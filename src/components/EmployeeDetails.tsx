
import { useEffect, useState } from "react";

import {
  Box,
  Tabs,
  Tab,
  Typography,
  Paper,
  CircularProgress,
  Button
} from "@mui/material";

import type { TeamMember, Task, Post, Comment } from "../types";

import { getPosts, getComments } from "../services/api";

import TaskList from "./TaskList";

interface EmployeeDetailsProps {
  member: TeamMember;
  tasks: Task[];
  onToggleTask: (id: number) => void;
  onDeleteTask: (id: number) => void;
  readOnly: boolean;
}

function EmployeeDetails({
  member,
  tasks,
  onToggleTask,
  onDeleteTask,
  readOnly
}: EmployeeDetailsProps) {
  const [activeTab, setActiveTab] = useState(0);

  const [posts, setPosts] = useState<Post[]>([]);
  const [loadingPosts, setLoadingPosts] = useState(false);

  const [expandedPostId, setExpandedPostId] =
    useState<number | null>(null);

  const [commentsByPost, setCommentsByPost] =
    useState<Record<number, Comment[]>>({});

  const [loadingComments, setLoadingComments] =
    useState<number | null>(null);

  const [error, setError] = useState("");

  // Fetch posts when the Messages tab is opened.
  useEffect(() => {
    if (activeTab !== 1) return;

    let cancelled = false;

    const fetchEmployeePosts = async () => {
      try {
        setLoadingPosts(true);
        setError("");

        const data = await getPosts(member.id);

        if (!cancelled) {
          setPosts(data);
        }
      } catch {
        if (!cancelled) {
          setError("Unable to load messages.");
        }
      } finally {
        if (!cancelled) {
          setLoadingPosts(false);
        }
      }
    };

    fetchEmployeePosts();

    return () => {
      cancelled = true;
    };
  }, [activeTab, member.id]);

  // Fetch comments only when they are not already cached.
  const handlePostClick = async (postId: number) => {
    if (expandedPostId === postId) {
      setExpandedPostId(null);
      return;
    }

    setExpandedPostId(postId);

    if (commentsByPost[postId]) {
      return;
    }

    try {
      setLoadingComments(postId);

      const data = await getComments(postId);

      setCommentsByPost((previous) => ({
        ...previous,
        [postId]: data
      }));
    } catch {
      setError("Unable to load comments.");
    } finally {
      setLoadingComments(null);
    }
  };

  return (
    <Paper elevation={3} sx={{ mt: 3, p: 3 }}>
      <Typography variant="h5" gutterBottom>
        {member.name}'s Details
      </Typography>

      <Tabs
        value={activeTab}
        onChange={(_, newValue) => setActiveTab(newValue)}
      >
        <Tab label="Tasks" />
        <Tab label="Messages" />
      </Tabs>

      <Box sx={{ mt: 2 }}>
        {activeTab === 0 && (
          <TaskList
            tasks={tasks}
            memberName={member.name}
            onToggleTask={onToggleTask}
            onDeleteTask={onDeleteTask}
            readOnly={readOnly}
          />
        )}

        {activeTab === 1 && (
          <Box>
            {loadingPosts && <CircularProgress />}

            {error && (
              <Typography color="error">
                {error}
              </Typography>
            )}

            {!loadingPosts && !error && posts.map((post) => (
              <Paper
                key={post.id}
                variant="outlined"
                sx={{ p: 2, mb: 2 }}
              >
                <Typography variant="h6">
                  {post.title}
                </Typography>

                <Typography sx={{ my: 1 }}>
                  {post.body}
                </Typography>

                <Button
                  onClick={() => handlePostClick(post.id)}
                >
                  {expandedPostId === post.id
                    ? "Hide Comments"
                    : "View Comments"}
                </Button>

                {expandedPostId === post.id && (
                  <Box sx={{ mt: 2 }}>
                    {loadingComments === post.id && (
                      <CircularProgress size={24} />
                    )}

                    {commentsByPost[post.id]?.map((comment) => (
                      <Box
                        key={comment.id}
                        sx={{
                          borderTop: "1px solid #ddd",
                          py: 1
                        }}
                      >
                        <Typography sx={{ fontWeight: "bold" }}>
                          {comment.name}
                        </Typography>

                        <Typography variant="body2" color="text.secondary">
                          {comment.email}
                        </Typography>

                        <Typography>
                          {comment.body}
                        </Typography>
                      </Box>
                    ))}
                  </Box>
                )}
              </Paper>
            ))}

            {!loadingPosts && !error && posts.length === 0 && (
              <Typography>No messages found.</Typography>
            )}
          </Box>
        )}
      </Box>
    </Paper>
  );
}

export default EmployeeDetails;
 