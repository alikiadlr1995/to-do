import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "./app/store";
import { fetchTasks } from "./features/tasks/tasksSlice";
import GlobalStyles from "./styles/GlobalStyles";
import AddTask from "./components/AddTask/AddTask";
import TaskList from "./components/TaskList/TaskList";
import {
  PageWrapper,
  Container,
  Toolbar,
  ToolbarInner,
  ToolbarBrand,
  ToolbarIcon,
  ToolbarTitle,
  ToolbarBadge,
  LoadingWrapper,
  Spinner,
  LoadingText,
  ErrorBox,
  EmptyState,
} from "./App.styles";
import { groupByStatus } from "./utils/groupByStatus";

const App = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { items, status } = useSelector((state: RootState) => state.tasks);
  const { pending } = groupByStatus(items);

  useEffect(() => {
    dispatch(fetchTasks());
  }, [dispatch]);

  return (
    <>
      <GlobalStyles />

      <Toolbar>
        <ToolbarInner>
          <ToolbarBrand>
            <ToolbarIcon>✅</ToolbarIcon>
            <ToolbarTitle>تسک‌ها</ToolbarTitle>
          </ToolbarBrand>
          {pending.length > 0 && (
            <ToolbarBadge>
              {pending.length} در انتظار
            </ToolbarBadge>
          )}
        </ToolbarInner>
      </Toolbar>

      <PageWrapper>
        <Container>
          {status === "loading" && (
            <LoadingWrapper>
              <Spinner />
              <LoadingText>در حال بارگذاری...</LoadingText>
            </LoadingWrapper>
          )}
          {status === "error" && (
            <ErrorBox>⚠️ خطا در دریافت اطلاعات</ErrorBox>
          )}
          {status === "idle" && items.length === 0 && (
            <EmptyState>
              <span className="icon">📋</span>
              <p className="title">هنوز تسکی نداری</p>
              <p className="subtitle">اولین تسکت رو از پایین اضافه کن</p>
            </EmptyState>
          )}
          {status === "idle" && items.length > 0 && (
            <TaskList tasks={items} />
          )}
        </Container>
      </PageWrapper>

      <AddTask />
    </>
  );
};

export default App;
