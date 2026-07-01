type SignupForm = {
  name: string,
  email: string,
  password: string
}

type LoginForm = Omit<SignupForm, "name">

type ApiError = {
  status: number,
  error: string,
  message: string,
  timestamp: string,
  validationErrors?: Record<string, string>
}

type TodoForm = {
  title: string,
  description?: string | null,
  taskPriority: "HIGH" | "MEDIUM" | "LOW",
  dueDate?: string | null,
  dueTime?: string | null
}

type Todo = {
  id: string,
  title: string,
  description?: string | null,
  checked: boolean,
  priority: "HIGH" | "MEDIUM" | "LOW",
  dueDate?: string | null,
  dueTime?: string | null,
  createdAt: string,
  isOptimistic?: boolean
}

type UpdateTodo = {
  title?: string | null,
  description?: string | null,
  checked?: boolean | null,
  priority?: boolean | null,
  dueDate?: string | null,
  dueTime?: string | null
}