import { avatarColor, initials } from '../../utils/helpers';

export default function Avatar({ name, size = 22 }) {
  const bg = avatarColor(name);
  const ini = initials(name);
  const fontSize = size < 20 ? 8 : 9;
  return (
    <div
      className="avatar"
      style={{ background: bg, width: size, height: size, fontSize }}
      title={name}
    >
      {ini}
    </div>
  );
}
