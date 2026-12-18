# Prayer timer and audio state

```mermaid
stateDiagram-v2
  [*] --> Idle
  Idle --> Intro: start selected duration
  Intro --> Running: intro animation completes
  Intro --> Idle: stop or change session
  Running --> Paused: pause timer
  Paused --> Running: resume timer
  Running --> Complete: time reaches zero
  Paused --> Idle: stop
  Running --> Idle: stop
  Idle --> TrackPicker: open track selector
  TrackPicker --> Idle: choose track or close
  Running --> TrackPicker: change track
  TrackPicker --> Running: choose track or close
  Running --> AudioLoading: choose/start music
  AudioLoading --> Running: audio ready
  AudioLoading --> Running: audio error / continue without music
  Complete --> Idle: reset for next session
```

Plain English: the timer has an animated intro, countdown, pause/resume and completion states. Track selection is a separate overlay and global client context is intended to keep the timer alive while navigating within the app. Background termination recovery is not verified.
