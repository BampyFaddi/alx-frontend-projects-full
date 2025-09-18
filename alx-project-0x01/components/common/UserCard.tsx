import { UserProps } from '../../interfaces';

export default function UserCard({ id, name, email, username }: UserProps) {
  return (
    <div className="border rounded-lg p-4 shadow hover:shadow-md transition">
      <h3 className="font-bold text-lg mb-1">{name}</h3>
      <p className="text-gray-700 mb-1">@{username}</p>
      <p className="text-gray-600">{email}</p>
      <span className="text-sm text-gray-500">User #{id}</span>
    </div>
  );
}
