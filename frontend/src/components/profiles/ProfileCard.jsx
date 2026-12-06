import { Link } from 'react-router-dom';
import { MapPin, Heart, Hash, User } from 'lucide-react';
import { getPhotoUrl } from '../../utils/format';

const ProfileCard = ({ profile, onLike, onUnlike }) => {
  const isConnected = profile.iLiked && profile.likedMe;
  const photo = getPhotoUrl(profile.profilePicture);

  return (
    <article className="overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 flex flex-col">
      <Link to={`/profile/${profile.id}`} className="relative block aspect-[3/4] bg-gray-200 dark:bg-gray-800">
        {photo ? (
          <img
            src={photo}
            alt={profile.firstName}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <User className="h-12 w-12 text-gray-400 dark:text-gray-600" />
          </div>
        )}

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-linear-to-t from-black/80 to-transparent" />

        <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-black/50 px-2 py-1 text-[11px] text-white">
          <span className={`h-1.5 w-1.5 rounded-full ${profile.isOnline ? 'bg-emerald-400' : 'bg-white/55'}`} />
          {profile.isOnline ? 'Online' : 'Offline'}
        </div>

        {isConnected && (
          <div className="absolute top-3 right-3 rounded-full bg-white/95 px-2 py-1 text-[11px] font-medium text-gray-900">
            Match
          </div>
        )}

        <div className="absolute inset-x-0 bottom-0 p-4 text-white">
          <h3 className="truncate text-2xl font-medium leading-none">
            {profile.firstName}, {profile.age}
          </h3>
          <p className="mt-1.5 flex items-center gap-1 text-sm text-white/80">
            {(profile.city || profile.distance != null) && (
              <>
                <MapPin className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">
                  {profile.city}
                  {profile.distance != null && (
                    <span>{profile.city ? ' · ' : ''}{profile.distance} km</span>
                  )}
                </span>
                <span className="text-white/50">·</span>
              </>
            )}
            <span className="shrink-0">Fame {profile.fameRating}</span>
          </p>
        </div>
      </Link>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="min-h-6">
          {profile.tags && profile.tags.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {profile.tags.slice(0, 3).map(tag => (
                <span
                  key={tag.id}
                  className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-700 dark:bg-gray-800 dark:text-gray-300"
                >
                  {tag.name}
                </span>
              ))}
              {profile.tags.length > 3 && (
                <span className="text-xs text-gray-500">+{profile.tags.length - 3}</span>
              )}
            </div>
          )}
        </div>

        <div className="min-h-4">
          {profile.commonTags > 0 && (
            <p className="flex items-center gap-1 text-xs text-gray-600 dark:text-gray-400">
              <Hash className="h-3 w-3" />
              {profile.commonTags} in common
            </p>
          )}
        </div>

        <div className="mt-auto">
          {profile.iLiked ? (
            <button
              type="button"
              onClick={() => onUnlike && onUnlike(profile.id)}
              className="flex w-full items-center justify-center gap-2 rounded-lg border border-gray-200 bg-gray-50 py-2 text-sm text-gray-800 hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700"
            >
              <Heart className="h-4 w-4 text-primary-500" fill="currentColor" />
              {isConnected ? 'Connected' : 'Liked'}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onLike && onLike(profile.id)}
              className="btn-primary w-full gap-2 py-2 text-sm"
            >
              <Heart className="h-4 w-4" />
              Like
            </button>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProfileCard;
