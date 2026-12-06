import { Link } from 'react-router-dom';
import { getPhotoUrl } from '../../utils/format';

const MatchMoment = ({ name, photo, onClose }) => {
  const src = getPhotoUrl(photo);

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-gray-950/80 p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="match-title"
    >
      <div className="w-full max-w-md text-center">
        {src && (
          <img
            src={src}
            alt=""
            className="mx-auto h-36 w-36 rounded-full object-cover ring-4 ring-white/90"
          />
        )}
        <p className="mt-6 text-xs font-semibold uppercase tracking-[0.22em] text-primary-200">
          It's a match
        </p>
        <h2 id="match-title" className="mt-3 text-4xl text-white">
          You and {name}
        </h2>
        <p className="mt-3 text-base text-white/75">
          You liked each other. The conversation is open.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link to="/chat" className="btn-primary px-5 py-2.5">
            Send a message
          </Link>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg px-5 py-2.5 text-white/90 hover:bg-white/10 transition-colors"
          >
            Keep browsing
          </button>
        </div>
      </div>
    </div>
  );
};

export default MatchMoment;
