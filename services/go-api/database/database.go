package database

import (
	"fmt"
	"log"

	"gorm.io/driver/sqlserver"
	"gorm.io/gorm"
)

// ตัวแปร DB นี้จะถูกเรียกใช้จากไฟล์อื่นได้ (เพราะขึ้นต้นด้วยตัวใหญ่)
var DB *gorm.DB

func ConnectDB() {

	dsn := "sqlserver://localhost:1433;database=MyProjectDB;user=my_nextjs_app;password=YourStrongPassword123;encrypt=true;trustServerCertificate=true"

	var err error
	DB, err = gorm.Open(sqlserver.Open(dsn), &gorm.Config{})

	if err != nil {
		log.Panic("❌ ต่อ Database ไม่ติด: " + err.Error())
	}

	fmt.Println("✅ เชื่อมต่อ SQL Server สำเร็จ!")
}
