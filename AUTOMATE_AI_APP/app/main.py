import tkinter as tk
import speech_recognition as sr
import threading

# Create the GUI application
root = tk.Tk()
root.title("Voice-Controlled App")

# Define button actions
def submit_action():
    print("Submit button clicked")
    label.config(text="Submit clicked!")

def cancel_action():
    print("Cancel button clicked")
    label.config(text="Cancel clicked!")

# Create buttons
submit_button = tk.Button(root, text="Submit", command=submit_action)
submit_button.pack(pady=10)

cancel_button = tk.Button(root, text="Cancel", command=cancel_action)
cancel_button.pack(pady=10)

label = tk.Label(root, text="Say a command...")
label.pack(pady=20)

# Voice command handler
def listen_for_commands():
    recognizer = sr.Recognizer()
    mic = sr.Microphone()

    with mic as source:
        label.config(text="Listening...")
        recognizer.adjust_for_ambient_noise(source)
        audio = recognizer.listen(source)

    try:
        command = recognizer.recognize_google(audio).lower()
        print(f"You said: {command}")

        if "submit" in command:
            submit_action()
        elif "cancel" in command:
            cancel_action()
        else:
            label.config(text="Unknown command")

    except sr.UnknownValueError:
        label.config(text="Could not understand audio")
    except sr.RequestError:
        label.config(text="Speech service error")

# Button to start listening
listen_button = tk.Button(root, text="Start Voice Command", command=lambda: threading.Thread(target=listen_for_commands).start())
listen_button.pack(pady=10)

# Run the app
root.mainloop()
