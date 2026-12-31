// Verifies the rat-as-guide (Commit B): once it has knocked the secret open and
// settled, walking up to it shows "Press E to talk", and E opens a dialogue box
// that nudges you toward your next objective. The rat's knock/reveal itself is
// covered by shoot:rooms; this focuses on the new TALK interaction.
import { mkdirSync } from 'node:fs';
import { startSmoke, watchPageErrors } from './lib/smoke.mjs';

const base = process.argv[2] || 'http://localhost:4173';
mkdirSync('.shots', { recursive: true });

const { ctx, page, fail: bad, finish, failures } = await startSmoke();
watchPageErrors(page, bad);

const ratPhase = () => page.evaluate(() => window.__sdpRatPhase);
const holdUntil = async (selector, keys, timeout = 12000) => {
  for (const k of keys) await page.keyboard.down(k);
  const ok = await page.waitForSelector(selector, { timeout }).then(
    () => true,
    () => false,
  );
  for (const k of keys) await page.keyboard.up(k);
  return ok;
};

// shoot:turtle walks up to the mic. Pick up that save on the next visit.
await page.addInitScript(() => {
  localStorage.setItem('sdp_progress_v1', JSON.stringify({ secretsFound: ['turtle-stage'] }));
});
await page.goto(base + '/?room=hallway&debug=1', { waitUntil: 'networkidle' });
await page
  .waitForSelector('.hud-menu-btn', { timeout: 15000 })
  .catch(() => bad('world never mounted'));
await page
  .waitForFunction(() => typeof window.__sdpRatPhase === 'string', null, { timeout: 8000 })
  .catch(() => bad('rat phase hook never appeared'));
await page.waitForTimeout(800);
// suppress the streamed welcome so it can't sit over the dialog
await page.addStyleTag({ content: '.hud-welcome{display:none !important}' });

let talkPrompt = false;
let dialogOpen = false;
let nudgeShown = false;

// 1) Trigger the rat: walk down the hall UNTIL it breaks off to knock (its phase
//    leaves 'lead'). Polling — not a fixed-duration walk — so it's robust on a
//    slow CI runner, where a fixed press covers less ground (clamped per-frame
//    delta) and might never reach the trigger zone. Then it knocks → reveals →
//    bolts → settles to 'done' on its own.
await page.keyboard.down('w');
await page
  .waitForFunction(() => window.__sdpRatPhase && window.__sdpRatPhase !== 'lead', null, {
    timeout: 16000,
  })
  .catch(() => {});
await page.keyboard.up('w');
const settled = await page
  .waitForFunction(() => window.__sdpRatPhase === 'done', null, { timeout: 12000 })
  .then(
    () => true,
    () => false,
  );
if (!settled) bad(`rat never settled to 'done' (phase ${await ratPhase()})`);

if (settled) {
  // 2) Walk over to the settled rat (it hugs the -X wall at the dark end): A+W
  //    heads -X/-Z toward it. Stop the moment the talk prompt shows.
  talkPrompt = await holdUntil('.hud-prompt--npc', ['a', 'w']);
  if (!talkPrompt) bad('rat: never got the "talk" prompt walking up to the settled rat');
  else {
    // 3) E opens the dialogue box, which carries a nudge toward the next objective.
    await page.keyboard.press('e');
    const dlg = await page
      .waitForSelector('.hud-dialog[aria-label="the rat"]', { timeout: 5000 })
      .catch(() => null);
    dialogOpen = !!dlg;
    if (!dialogOpen) bad('rat: pressing E did not open the dialogue box');
    else {
      const rat = page.getByRole('dialog', { name: 'the rat' });
      const reply = async (line, button) => {
        if (!(await rat.getByText(line, { exact: true }).count())) bad('rat: missing ' + line);
        await rat.getByRole('button', { name: button, exact: true }).click({ timeout: 5000 });
      };
      await reply('Saw you at the Turtle.', 'How’d it sound?');
      // A walkout before the punch line should leave the exchange available.
      await page.keyboard.press('Escape');
      await page.keyboard.press('e');
      await reply('Saw you at the Turtle.', 'How’d it sound?');
      await reply('Little bassy.', 'Where were you?');
      await page.screenshot({ path: '.shots/rat-review.png' });
      await reply('In the wall.', '…thanks, rat');
      await page.keyboard.press('e');
      await rat.locator('.hud-dialog__nudge').waitFor({ timeout: 5000 });
      const nudge = await page.$('.hud-dialog__nudge');
      const txt = nudge ? ((await nudge.textContent()) ?? '').trim() : '';
      nudgeShown = txt.length > 0;
      if (!nudgeShown) bad('rat: dialogue had no objective nudge');
      await page.screenshot({ path: '.shots/rat.png' });
      await rat.getByRole('button', { name: 'Too much bass?' }).click({ timeout: 5000 });
      await reply('God no. I put my bed there.', 'You heard the whole set?');
      await reply('Hang on. I’ll rewind it.', 'You bootlegged my show?');
      await reply('I recorded my living room. You were in it.', 'Lemme hear.');
      const button = (name) => rat.getByRole('button', { name, exact: true });
      await button('Knock 1').click({ timeout: 5000 });
      await button('Knock 6').click({ timeout: 5000 });
      await button('▶ Play').click({ timeout: 10000 });
      await button('In the room').click({ timeout: 5000 });
      await button('seven').click({ timeout: 10000 });
      await button('Save take').click({ timeout: 5000 });
      await page.screenshot({ path: '.shots/rat-tape.png' });
      if (
        !(await page.evaluate(
          () => window.__sdpMusicSuppressed && localStorage.getItem('sdp_wall_v1') === '7-16R',
        ))
      )
        bad('rat: tape did not duck the radio and save the part');
      // Esc closes the deck too, releasing the radio.

      await page.keyboard.press('Escape');
      await page.waitForTimeout(200);
      if (await page.$('.hud-dialog[aria-label="the rat"]'))
        bad('rat: Escape did not close the dialogue box');
      if (await page.evaluate(() => window.__sdpMusicSuppressed)) bad('rat: radio still ducked');
      await page.keyboard.press('e');
      await button('Play our tape').click({ timeout: 5000 });
      if ((await button('Knock 6').getAttribute('aria-pressed')) !== 'true')
        bad('rat: lost our part');
      await button('Eject').click({ timeout: 5000 });
      await rat.locator('.hud-dialog__nudge').waitFor({ timeout: 5000 });
      await page.keyboard.press('Escape');
    }
  }
}

console.log(
  `rat -> settled=${settled} talkPrompt=${talkPrompt} dialog=${dialogOpen} nudge=${nudgeShown} errors=${failures()}`,
);

await ctx.close();
await finish('\nrat checks passed.', `\n${failures()} rat check(s) FAILED`);
