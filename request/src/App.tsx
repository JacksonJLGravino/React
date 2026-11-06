import UserInfo from "./assets/components/user-info";
import UserNewForm from "./assets/components/user-new-form";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import UsersList from "./assets/components/users-list";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <UserInfo />
      <hr />
      <UserNewForm />
      <hr />
      <UsersList />
    </QueryClientProvider>
  );
}

export default App;
