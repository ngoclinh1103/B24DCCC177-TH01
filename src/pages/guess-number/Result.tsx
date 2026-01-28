type Props = {
  message: string;
};

const Result: React.FC<Props> = ({ message }) => {
  if (!message) return null;
  return <p>{message}</p>;
};

export default Result;
