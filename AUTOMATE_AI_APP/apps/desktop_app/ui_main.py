from PyQt5.QtWidgets import (
    QWidget, QPushButton, QLabel, QTextEdit, QComboBox,
    QDateTimeEdit, QVBoxLayout, QHBoxLayout, QGroupBox
)

class Ui_MainWindow:
    def setupUi(self, MainWindow):
        self.centralwidget = QWidget(MainWindow)

        # Voice Command Section
        self.voiceGroup = QGroupBox("🎙️ Voice Command")
        self.btnVoice = QPushButton("Start Listening")
        voiceLayout = QVBoxLayout()
        voiceLayout.addWidget(self.btnVoice)
        self.voiceGroup.setLayout(voiceLayout)

        # Manual Post Section
        self.postGroup = QGroupBox("📤 Manual Post")
        self.textPost = QTextEdit()
        self.comboPlatform = QComboBox()
        self.comboPlatform.addItems(["Facebook", "YouTube"])
        self.btnPost = QPushButton("Post Now")
        postLayout = QVBoxLayout()
        postLayout.addWidget(QLabel("Content:"))
        postLayout.addWidget(self.textPost)
        postLayout.addWidget(QLabel("Platform:"))
        postLayout.addWidget(self.comboPlatform)
        postLayout.addWidget(self.btnPost)
        self.postGroup.setLayout(postLayout)

        # Scheduler Section
        self.scheduleGroup = QGroupBox("📅 Schedule Post")
        self.textSchedule = QTextEdit()
        self.comboAccount = QComboBox()
        self.comboAccount.addItems(["Account A", "Account B"])
        self.dateTimePicker = QDateTimeEdit()
        self.btnSchedule = QPushButton("Schedule")
        scheduleLayout = QVBoxLayout()
        scheduleLayout.addWidget(QLabel("Content:"))
        scheduleLayout.addWidget(self.textSchedule)
        scheduleLayout.addWidget(QLabel("Account:"))
        scheduleLayout.addWidget(self.comboAccount)
        scheduleLayout.addWidget(QLabel("Time:"))
        scheduleLayout.addWidget(self.dateTimePicker)
        scheduleLayout.addWidget(self.btnSchedule)
        self.scheduleGroup.setLayout(scheduleLayout)

        # Main Layout
        mainLayout = QHBoxLayout()
        leftLayout = QVBoxLayout()
        rightLayout = QVBoxLayout()

        leftLayout.addWidget(self.voiceGroup)
        leftLayout.addWidget(self.postGroup)
        rightLayout.addWidget(self.scheduleGroup)

        mainLayout.addLayout(leftLayout)
        mainLayout.addLayout(rightLayout)

        self.centralwidget.setLayout(mainLayout)
        MainWindow.setCentralWidget(self.centralwidget)
