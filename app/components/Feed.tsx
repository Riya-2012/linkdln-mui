"use client";

import {
  Box,
  Card,
  CardContent,
  Avatar,
  Typography,
  Divider,
  IconButton,
  Stack,
  Button,
} from "@mui/material";

import ImageIcon from "@mui/icons-material/Image";
import VideoIcon from "@mui/icons-material/OndemandVideo";
import DescriptionIcon from "@mui/icons-material/Description";

import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import ThumbUpOffAltIcon from "@mui/icons-material/ThumbUpOffAlt";
import ChatBubbleOutlineIcon from "@mui/icons-material/ChatBubbleOutline";
import RepeatIcon from "@mui/icons-material/Repeat";
import SendIcon from "@mui/icons-material/Send";

export default function Feed() {
  const posts = [
    {
      id: 1,
      name: "Desi Founder",
      avatar: "/avatar.jpg",
      time: "1h",
      text: "The hardest part of entrepreneurship is believing in something long before the evidence shows up.",
    },
    {
      id: 2,
      name: "Aarsh Patel",
      avatar: "/avatar.jpg",
      time: "2d",
      text: "Role: Intern – Software Development Engineer (Frontend)",
    },
  ];

  return (
    <Stack spacing={2}>
      <StartPost />
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </Stack>
  );
}

function StartPost() {
  return (
    <Card>
      <CardContent>
        <Stack spacing={2}>
          <Stack direction="row" spacing={2} alignItems="center">
            <Avatar src="/avatar.jpg" />
            <Typography variant="body2" color="text.secondary">
              Start a post
            </Typography>
          </Stack>

          <Divider />

          <Stack direction="row" justifyContent="space-around">
            <PostOption icon={<ImageIcon />} label="Photo" />
            <PostOption icon={<VideoIcon />} label="Video" />
            <PostOption icon={<DescriptionIcon />} label="Write article" />
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
}

function PostCard({ post }: any) {
  return (
    <Card>
      <CardContent>
        <Stack spacing={2}>
          {/* Header */}
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
          >
            <Stack direction="row" spacing={2}>
              <Avatar src={post.avatar} />

              <Stack>
                <Typography variant="subtitle1">
                  {post.name}
                </Typography>

                <Typography variant="caption" color="text.secondary">
                  {post.time}
                </Typography>
              </Stack>
            </Stack>

            <IconButton size="small">
              <MoreHorizIcon fontSize="small" />
            </IconButton>
          </Stack>

          {/* Content */}
          <Typography variant="body2">
            {post.text}
          </Typography>

          <Divider />

          {/* Actions */}
          <Stack direction="row" justifyContent="space-around">
            <Action icon={<ThumbUpOffAltIcon />} label="Like" />
            <Action icon={<ChatBubbleOutlineIcon />} label="Comment" />
            <Action icon={<RepeatIcon />} label="Repost" />
            <Action icon={<SendIcon />} label="Send" />
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
}

function PostOption({ icon, label }: any) {
  return (
    <Stack direction="row" spacing={1} alignItems="center">
      {icon}
      <Typography variant="body2">
        {label}
      </Typography>
    </Stack>
  );
}

function Action({ icon, label }: any) {
  return (
    <Stack direction="row" spacing={1} alignItems="center">
      {icon}
      <Typography variant="caption">
        {label}
      </Typography>
    </Stack>
  );
}