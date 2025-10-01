# 🍬 Candy Saving Game Experiment

This project is an **experimental game** designed to study how **framing effects** (gain vs. loss) influence saving behavior.  
It was built with **React + TypeScript (Vite)** and can be deployed easily on **Vercel/Netlify/GitHub Pages**.

---

## 🎮 Game Concept

Players receive a certain amount of **candy** each round and must decide how much to **save** or **spend**.  
The game runs for **6 rounds**, and the goal is to analyze how participants respond to **different message framings**.

- **Group A (Gain Frame)**  
  - Special popup:  
    > "🔵 If you save 36 candies within 6 rounds, you will receive a bonus of +6 candies."  
  - Reminder at Round 4:  
    > "Remaining X candies to reach the goal."  
  - Message color: **Blue**

- **Group B (Loss Frame)**  
  - Special popup:  
    > "🔴 If you fail to save 36 candies, you will not receive a bonus of +6 candies."  
  - Reminder at Round 4:  
    > "Still missing X candies to avoid losing the bonus."  
  - Message color: **Red**

- **Group C (Control Group)**  
  - No special popup  
  - No reminders  
  - Standard gameplay
