package main

import (
	"log"

	"github.com/gofiber/fiber/v2"
	"github.com/gofiber/fiber/v2/middleware/cors"
)

func main() {
	app := fiber.New()

	app.Use(cors.New())

	app.Get("/golang-page", func(c *fiber.Ctx) error {

		c.Set("Content-Type", "text/html; charset=utf-8")

		return c.SendString(`
			<!DOCTYPE html>
			<html>
				<head>
					<title>Golang Page</title>
					<meta charset="UTF-8"> <meta name="viewport" content="width=device-width, initial-scale=1.0">
					
					<link href="https://fonts.googleapis.com/css2?family=Kanit:wght@300;400&display=swap" rel="stylesheet">
					
					<style>
						body { 
							font-family: 'Kanit', sans-serif; 
							text-align: center; 
							padding: 50px; 
							background-color: #f0f8ff; 
						}
						h1 { color: #007bff; }
						.btn {
							display: inline-block;
							padding: 10px 20px;
							background-color: #228be6;
							color: white;
							text-decoration: none;
							border-radius: 5px;
							margin-top: 20px;
						}
						.btn:hover { background-color: #1c7ed6; }
					</style>
				</head>
				<body>
					<h1>go lang test page</h1>
					
					<br>
					
					<a href="http://localhost:3000" class="btn">
						go back
					</a>
				</body>
			</html>
		`)
	})

	app.Get("/api/hello", func(c *fiber.Ctx) error {
		return c.JSON(fiber.Map{
			"message": "Hello World",
			"from":    "Golang",
		})
	})

	// รันที่ Port 8080
	log.Fatal(app.Listen(":8080"))
}
