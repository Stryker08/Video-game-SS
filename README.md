# Minecraft Players API

## Description

This project is a REST API built with Express and MySQL using Docker.
It manages player data for a Minecraft-style video game.

The API allows you to:

* Create players
* View players
* Update players
* Delete players

---

## How to Run the Project

1. Make sure Docker Desktop is installed.
2. Open the project folder in your terminal.
3. Run:

```
docker-compose up --build
```

4. Open your browser:

API:

```
http://localhost:3000/players
```

phpMyAdmin:

```
http://localhost:8080
```

---

## Database Info

Database name:

```
minecraft_db
```

Table name:

```
players
```

Table fields:

* id (Primary Key)
* username
* level
* health
* created_at

---

## API Routes

GET /players
→ Returns all players

GET /players/:id
→ Returns one player by ID

POST /players
→ Creates a new player

PUT /players/:id
→ Updates a player

DELETE /players/:id
→ Deletes a player
