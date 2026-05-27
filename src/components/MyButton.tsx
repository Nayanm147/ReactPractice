import { useState } from "react";
import { Button } from "antd";

const MyButton = () => {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    setCount(prevCount => prevCount + 1);
  };

  return (
    <Button type="primary" onClick={handleClick}>
      Clicked {count} times
    </Button>
  );
};

export default MyButton;
