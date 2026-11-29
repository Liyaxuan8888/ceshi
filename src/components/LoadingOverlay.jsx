import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSpinner } from '@fortawesome/free-solid-svg-icons';

const LoadingOverlay = ({ loading, progress, current = 0, total = 0, fileName = '' }) => {
  if (!loading) return null;

  const showProgress = typeof progress === 'number' && !Number.isNaN(progress);

  if (!showProgress) {
    return (
      <div className="backdrop-blur-sm left-0 top-0 h-full w-full absolute flex items-center justify-center z-50 cursor-not-allowed">
        <FontAwesomeIcon icon={faSpinner} className="text-4xl text-gray-400 animate-spin" />
      </div>
    );
  }

  const percent = Math.max(0, Math.min(100, Math.round(progress)));
  const multiple = total > 1;

  return (
    <div
      className="backdrop-blur-sm bg-white/70 left-0 top-0 h-full w-full absolute flex items-center justify-center z-50 cursor-not-allowed px-6"
      role="status"
      aria-live="polite"
    >
      <div className="w-full max-w-md">
        <div className="mb-2 flex items-baseline justify-between">
          <span className="text-gray-800">上传中</span>
          <span className="text-gray-800 tabular-nums">{percent}%</span>
        </div>
        <div
          className="h-2 w-full overflow-hidden rounded-md bg-slate-200"
          role="progressbar"
          aria-valuenow={percent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="上传进度"
        >
          <div
            className="h-full rounded-md bg-green-500 transition-[width] duration-150 ease-out"
            style={{ width: `${percent}%` }}
          />
        </div>
        {multiple && (
          <div className="mt-2 text-sm text-cyan-600">
            第 {current} / {total} 张
          </div>
        )}
        {multiple && fileName ? (
          <div className="mt-1 truncate text-sm text-gray-500" title={fileName}>
            {fileName}
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default LoadingOverlay;
