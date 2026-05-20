import useStore from '../../store/useStore';

export default function Toast() {
  const { toastVisible, toastMsg, toastIcon } = useStore();
  return (
    <div className={`toast ${toastVisible ? 'show' : ''}`}>
      {toastIcon} {toastMsg}
    </div>
  );
}
