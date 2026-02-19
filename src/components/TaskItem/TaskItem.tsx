import { useEffect, useRef, useState } from "react";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../../app/store";
import { toggleTask, removeTask, editTask } from "../../features/tasks/tasksSlice";
import type { Task } from "../../types";
import {
  Item,
  Checkbox,
  Title,
  EditInput,
  ActionGroup,
  EditButton,
  DeleteButton,
} from "./TaskItem.styles";

interface Props {
  task: Task;
}

const TaskItem = ({ task }: Props) => {
  const dispatch = useDispatch<AppDispatch>();
  const [isEditing, setIsEditing] = useState(false);
  const [value, setValue] = useState(task.title);
  const inputRef = useRef<HTMLInputElement>(null);
  const ignoreNextToggleRef = useRef(false);

  useEffect(() => {
    if (isEditing) inputRef.current?.focus();
  }, [isEditing]);

  useEffect(() => {
    if (!isEditing) setValue(task.title);
  }, [task.title, isEditing]);

  const handleSave = () => {
    const nextTitle = value.trim();
    if (!nextTitle) {
      setValue(task.title);
      setIsEditing(false);
      return;
    }
    if (nextTitle !== task.title) {
      dispatch(editTask({ id: task.id, title: nextTitle }));
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setValue(task.title);
    setIsEditing(false);
  };

  return (
    <Item
      $completed={task.completed}
      onClick={() => {
        if (ignoreNextToggleRef.current) {
          ignoreNextToggleRef.current = false;
          return;
        }
        if (!isEditing) dispatch(toggleTask(task.id));
      }}
    >
      <Checkbox
        $completed={task.completed}
        onClick={(e) => {
          if (isEditing) {
            e.stopPropagation();
            ignoreNextToggleRef.current = true;
            handleSave();
          }
        }}
      >
        {task.completed && (
          <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
            <path
              d="M2 6.5L5.5 10L11 3"
              stroke="white"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </Checkbox>
      {isEditing ? (
        <EditInput
          ref={inputRef}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onClick={(e) => e.stopPropagation()}
          onBlur={() => {
            ignoreNextToggleRef.current = true;
            handleSave();
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSave();
            if (e.key === "Escape") handleCancel();
          }}
        />
      ) : (
        <Title $completed={task.completed}>{task.title}</Title>
      )}
      <ActionGroup>
        <EditButton
          onMouseDown={(e) => {
            if (isEditing) e.preventDefault();
          }}
          onClick={(e) => {
            e.stopPropagation();
            if (isEditing) {
              ignoreNextToggleRef.current = true;
              handleSave();
              return;
            }
            setIsEditing(true);
          }}
          aria-label={isEditing ? "ذخیره تسک" : "ویرایش تسک"}
        >
          {isEditing ? (
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
              <path
                d="M5 12.5L9.5 17L19 7.5"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          ) : (
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 20H20"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
              />
              <path
                d="M16.5 3.5C17.3284 2.67157 18.6716 2.67157 19.5 3.5C20.3284 4.32843 20.3284 5.67157 19.5 6.5L8 18L4 19L5 15L16.5 3.5Z"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </EditButton>
        <DeleteButton
          disabled={isEditing}
          onClick={(e) => {
            e.stopPropagation();
            if (isEditing) return;
            dispatch(removeTask(task.id));
          }}
          aria-label="حذف تسک"
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
            <path
              d="M18 6L6 18M6 6L18 18"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>
        </DeleteButton>
      </ActionGroup>
    </Item>
  );
};

export default TaskItem;
