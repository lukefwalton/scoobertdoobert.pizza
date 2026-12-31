import { itemById } from '../data/items';
import { receiptSongs } from '../data/songMeta';
import { useProgressStore } from '../state/progressStore';

export function SongReceipt() {
  const found = useProgressStore((s) => s.discoveredSongs);
  const items = useProgressStore((s) => s.itemsHeld);
  // Older saves kept some cassettes only in inventory. Append any missing
  // tracks in pickup order, without moving songs already on the receipt.
  const songs = receiptSongs(
    found,
    items.map((id) => itemById(id)?.track),
  );
  if (!songs.length) return null;

  const rows = songs.map(({ title, listenUrl }) => (
    <li key={listenUrl}>
      <a href={listenUrl} target="_blank" rel="noopener noreferrer">
        {title}
      </a>
    </li>
  ));
  return (
    <section className="song-receipt" aria-label="Your receipt">
      <h2>Beach Pizza Shop</h2>
      <p>YOUR RECEIPT</p>
      <p className="song-receipt__label">Play the full songs</p>
      <ol>{rows.slice(0, 3)}</ol>
      {rows.length > 3 && (
        <details>
          <summary>{rows.length - 3} more on your order</summary>
          <ol start={4}>{rows.slice(3)}</ol>
        </details>
      )}
      <p className="song-receipt__total">
        <b>TOTAL</b> <b>$0.00</b>
      </p>
      <p>Served by the rat</p>
    </section>
  );
}
