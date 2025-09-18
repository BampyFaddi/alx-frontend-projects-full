import { PostProps } from '../../interfaces';

export default function PostCard({ id, title, body }: PostProps) {
  return (
    <div className="border rounded-lg p-4 shadow hover:shadow-md transition">
      <h3 className="font-bold text-lg mb-2">{title}</h3>
      <p className="text-gray-700 mb-2">{body}</p>
      <span className="text-sm text-gray-500">Post #{id}</span>
    </div>
  );
}
