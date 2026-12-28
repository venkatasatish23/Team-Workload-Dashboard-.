
import axios from "axios";
import type { TeamMember, Task, Post, Comment } from "../types";

const API = "https://jsonplaceholder.typicode.com";

// Controls simulated API failure.
let simulateApiFailure = false;

export const setApiFailureSimulation = (
  shouldFail: boolean
): void => {
  simulateApiFailure = shouldFail;
};

// Fetch all team members.
export const getMembers = async (): Promise<TeamMember[]> => {
  if (simulateApiFailure) {
    throw new Error("Simulated API failure");
  }

  const response = await axios.get(`${API}/users`);
  return response.data;
};

// Fetch all tasks.
export const getTasks = async (): Promise<Task[]> => {
  const response = await axios.get(`${API}/todos`);
  return response.data;
};

// Fetch posts written by a selected employee.
export const getPosts = async (userId: number): Promise<Post[]> => {
  const response = await axios.get(
    `${API}/posts?userId=${userId}`
  );

  return response.data;
};

// Fetch comments belonging to a selected post.
export const getComments = async (postId: number): Promise<Comment[]> => {
  const response = await axios.get(
    `${API}/comments?postId=${postId}`
  );

  return response.data;
};