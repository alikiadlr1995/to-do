import type { Task } from "../../types";
import { groupByStatus } from "../../utils/groupByStatus";
import TaskItem from "../TaskItem/TaskItem";
import {
  ListWrapper,
  Section,
  SectionHeader,
  SectionTitle,
  Dot,
  Badge,
  Empty,
} from "./TaskList.styles";

interface TaskListProps {
  tasks: Task[];
}

const TaskList = ({ tasks }: TaskListProps) => {
  const { completed, pending } = groupByStatus(tasks);

  return (
    <ListWrapper>
      <Section>
        <SectionHeader>
          <SectionTitle $color="#5856D6">
            <Dot $color="#5856D6" />
            در انتظار
          </SectionTitle>
          <Badge $bg="#EFEDFF" $color="#5856D6">{pending.length}</Badge>
        </SectionHeader>
        {pending.length === 0 ? (
          <Empty>
            <span>🎉</span>
            همه تسک‌ها انجام شدن!
          </Empty>
        ) : (
          pending.map((task) => <TaskItem key={task.id} task={task} />)
        )}
      </Section>

      {completed.length > 0 && (
        <Section>
          <SectionHeader>
            <SectionTitle $color="#34C759">
              <Dot $color="#34C759" />
              انجام شده
            </SectionTitle>
            <Badge $bg="#EDFAF1" $color="#34C759">{completed.length}</Badge>
          </SectionHeader>
          {completed.map((task) => <TaskItem key={task.id} task={task} />)}
        </Section>
      )}
    </ListWrapper>
  );
};

export default TaskList;
