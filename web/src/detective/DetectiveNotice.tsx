import { closedNotice } from './closed';
import './detective.css';

/** What stands where the chat was, now that the Detective is switched off. */
export function DetectiveNotice() {
  return (
    <div className="detective">
      <header className="detective-header">
        <h2 className="detective-title">Detective</h2>
      </header>
      <div className="detective-transcript">
        <div className="detective-intro">
          <h3 className="detective-intro-heading">{closedNotice.heading}</h3>
          <p className="detective-intro-text">{closedNotice.text}</p>
          <p className="detective-notice-thanks">{closedNotice.thanks}</p>
        </div>
      </div>
    </div>
  );
}
