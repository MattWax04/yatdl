# Yet Another To-Do List

Yet Another To-Do List is a customizable task management app designed to make organizing everyday work simple and approachable. Users can create notes, personalize the look of their list with different colour schemes and background images, and get on-screen instructions when launching the app for an easier first-time experience.

## Features

- Add and manage to-do list items
- Automatic list refresh when new items are added
- Personalized display with selectable colour schemes and background images
- On-screen instructions shown at startup
- Dockerized development environment for frontend, backend, and database services

## Images

<img width="2559" height="1344" alt="image" src="https://github.com/user-attachments/assets/be113975-34ff-496f-aebf-98ba1dfbc1a6" />


## Tech Stack

- **Frontend:** React + TypeScript
- **Backend:** Containerized service
- **Database:** Containerized database
- **Tooling:** Docker Compose, GitLab

## Getting Started

### Prerequisites

Make sure you have the following installed:

- Docker
- Docker Compose

### Run with Docker

From the project root directory:

```bash
docker compose build
docker compose up
````

To stop the app:

```bash
docker compose down
```

## Project Structure

This project runs as multiple services through Docker Compose:

* **frontend** — user interface
* **backend** — application logic
* **database** — persistent storage

## User Experience Highlights

### Personalization

Users can customize the appearance of their to-do list by choosing a background colour or image from a dropdown menu. The background updates dynamically for a more personalized experience.

### On-Display Instructions

When the application starts, users are shown a popup with simple usage instructions. This helps new users quickly understand how to interact with the app.

### Reliable Item Refresh

When a user adds a new to-do item, the display refreshes correctly so the new note appears immediately without requiring manual action.

## Development Process

The team used an agile sprint-based workflow with scheduled planning meetings, assigned tasks, and a shared scrum board. Work was organized through GitLab issues and tracked through commit logs and contribution dashboards.


## Team

* Himanshu Seervi
* Luc Levesque
* Matthew Wax
* Sheil Patel
* Yousef Ibrahim Ahmed Hamid Uddin

