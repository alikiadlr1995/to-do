import { useState } from "react";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../../app/store";
import { addTask } from "../../features/tasks/tasksSlice";
import { BottomBar, BarInner, Input, AddButton } from "./AddTask.styles";

const AddTask = () => {
  const dispatch = useDispatch<AppDispatch>();
  const [value, setValue] = useState("");

  const handleAdd = () => {
    if (!value.trim()) return;
    dispatch(addTask(value.trim()));
    setValue("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleAdd();
  };

  return (
    <BottomBar>
      <BarInner>
        <Input
          placeholder="تسک جدید اضافه کن..."
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <AddButton onClick={handleAdd} $active={value.trim().length > 0}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 5v14M5 12h14"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
        </AddButton>
      </BarInner>
    </BottomBar>
  );
};

export default AddTask;
