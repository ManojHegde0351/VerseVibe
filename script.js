class AdvancedMusicPlayer {
  constructor() {
    this.isPlaying = false
    this.currentTrack = null
    this.currentTime = 0
    this.totalTime = 0
    this.volume = 0.7
    this.crossfadeEnabled = false
    this.binauralBeatsEnabled = false
    this.sleepTimerActive = false
    this.sleepTimerMinutes = 0
    this.voiceControlActive = false
    this.karaokeMode = false
    this.socialRoomActive = false

    this.tracks = [
      {
        id: 1,
        title: "Rhonda",
        artist: "Oliver Huntemann",
        duration: "2:45",
        durationSeconds: 165,
        genre: "Techno",
        energy: "High Energy",
        mood: "Energetic",
      },
      {
        id: 2,
        title: "Madness (Melle talks to...)",
        artist: "Olivier Huntemann",
        duration: "3:14",
        durationSeconds: 194,
        genre: "Electronic",
        energy: "High Energy",
        mood: "Intense",
      },
      {
        id: 3,
        title: "Heartbeat",
        artist: "Enrico",
        duration: "4:18",
        durationSeconds: 258,
        genre: "Deep House",
        energy: "Medium Energy",
        mood: "Uplifting",
      },
      {
        id: 4,
        title: "Expand",
        artist: "Pleasurekraft",
        duration: "5:12",
        durationSeconds: 312,
        genre: "Progressive",
        energy: "High Energy",
        mood: "Uplifting",
      },
      {
        id: 5,
        title: "Empress",
        artist: "Snow Strippers",
        duration: "3:45",
        durationSeconds: 225,
        genre: "Ambient",
        energy: "Low Energy",
        mood: "Relaxing",
      },
      {
        id: 6,
        title: "Books Theme",
        artist: "Artist Name",
        duration: "4:22",
        durationSeconds: 262,
        genre: "Lo-Fi",
        energy: "Low Energy",
        mood: "Relaxing",
      },
    ]

    this.currentTrackIndex = -1
    this.currentTrack = null

    this.initializeElements()
    this.bindEvents()
    this.initializeParticles()
    this.initializeWaveforms()
    this.startTimeUpdate()
    this.initializeGestureControls()
  }

  initializeElements() {
    // Views
    this.songsView = document.getElementById("songsView")
    this.cueView = document.getElementById("cueView")
    this.closeCueBtn = document.getElementById("closeCueBtn")

    // Main elements
    this.trackItems = document.querySelectorAll(".track-item")
    this.currentTrackTitle = document.getElementById("currentTrackTitle")
    this.currentTrackArtist = document.getElementById("currentTrackArtist")
    this.albumArt = document.getElementById("albumArt")
    this.progressFill = document.getElementById("progressFill")
    this.progressHandle = document.getElementById("progressHandle")
    this.currentTimeEl = document.getElementById("currentTime")
    this.totalTimeEl = document.getElementById("totalTime")

    // Control elements
    this.crossfadeBtn = document.getElementById("crossfadeBtn")
    this.crossfadeIndicator = document.getElementById("crossfadeIndicator")
    this.binauralToggle = document.getElementById("binauralToggle")
    this.voiceIndicator = document.getElementById("voiceIndicator")

    // Timer elements
    this.sleepTimer = document.getElementById("sleepTimer")
    this.timerToggle = document.getElementById("timerToggle")
    this.timerDisplay = document.getElementById("timerDisplay")

    // Overlay elements
    this.karaokeOverlay = document.getElementById("karaokeOverlay")
    this.socialRoomOverlay = document.getElementById("socialRoomOverlay")
    this.closeKaraoke = document.getElementById("closeKaraoke")
    this.closeRoom = document.getElementById("closeRoom")

    // Effect buttons
    this.effectBtns = document.querySelectorAll(".effect-btn")

    // Gesture area
    this.gestureArea = document.getElementById("gestureArea")

    // Lyrics
    this.lyricsDisplay = document.getElementById("lyricsDisplay")
    this.lyricLines = document.querySelectorAll(".lyric-line")

    // Next songs list
    this.nextSongsList = document.getElementById("nextSongsList")
  }

  bindEvents() {
    // Close cue player
    this.closeCueBtn.addEventListener("click", () => {
      this.closeCuePlayer()
    })

    // Track item clicks
    this.trackItems.forEach((item, index) => {
      item.addEventListener("click", (e) => {
        if (e.target.closest(".track-actions")) return
        this.selectTrackWithAnimation(index)
      })

      // Individual action buttons
      const playBtn = item.querySelector(".play-btn")
      const likeBtn = item.querySelector(".like-btn")
      const karaokeBtn = item.querySelector(".karaoke-btn")
      const shareBtn = item.querySelector(".share-btn")

      playBtn.addEventListener("click", (e) => {
        e.stopPropagation()
        this.createRipple(e.target, e)
        if (this.currentTrackIndex === index) {
          this.togglePlay()
        } else {
          this.selectTrackWithAnimation(index)
        }
      })

      likeBtn.addEventListener("click", (e) => {
        e.stopPropagation()
        this.createRipple(e.target, e)
        this.toggleLike(likeBtn, index)
      })

      karaokeBtn.addEventListener("click", (e) => {
        e.stopPropagation()
        this.createRipple(e.target, e)
        this.openKaraokeMode()
      })

      shareBtn.addEventListener("click", (e) => {
        e.stopPropagation()
        this.createRipple(e.target, e)
        this.openSocialRoom()
      })
    })

    // Crossfade toggle
    this.crossfadeBtn.addEventListener("click", () => {
      this.toggleCrossfade()
    })

    // Binaural beats toggle
    this.binauralToggle.addEventListener("change", () => {
      this.toggleBinauralBeats()
    })

    // Sleep timer
    this.timerToggle.addEventListener("click", () => {
      this.toggleSleepTimer()
    })

    document.querySelectorAll(".timer-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const minutes = btn.dataset.minutes
        this.setSleepTimer(minutes)
      })
    })

    // Effect buttons
    this.effectBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        this.toggleAudioEffect(btn)
      })
    })

    // Progress bar
    document.getElementById("progressBar").addEventListener("click", (e) => {
      this.seekTo(e)
    })

    // Overlay controls
    this.closeKaraoke.addEventListener("click", () => {
      this.closeKaraokeMode()
    })

    this.closeRoom.addEventListener("click", () => {
      this.closeSocialRoom()
    })

    // Navigation
    document.querySelectorAll(".sidebar-nav li").forEach((item) => {
      item.addEventListener("click", () => {
        this.navigateToSection(item)
      })
    })

    // Voice control
    document.querySelector('[data-section="voice-control"]').addEventListener("click", () => {
      this.toggleVoiceControl()
    })

    // Keyboard shortcuts
    document.addEventListener("keydown", (e) => {
      this.handleKeyboardShortcuts(e)
    })

    // Queue actions
    document.querySelectorAll(".queue-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation()
        this.handleQueueAction(btn)
      })
    })
  }

  selectTrackWithAnimation(index) {
    const newTrack = this.tracks[index]
    const trackItem = this.trackItems[index]

    // Add selection animation
    trackItem.style.transform = "scale(1.02)"
    trackItem.style.boxShadow = "0 8px 32px rgba(102, 126, 234, 0.3)"

    setTimeout(() => {
      trackItem.style.transform = ""
      trackItem.style.boxShadow = ""
    }, 200)

    // Animate CUE panel update
    this.animateCueUpdate(newTrack)

    // Update current track
    this.currentTrackIndex = index
    this.currentTrack = newTrack
    this.currentTime = 0
    this.totalTime = newTrack.durationSeconds

    // Update UI
    this.updateTrackStates()
    this.updateCurrentTrackDisplay()
    this.updateNextSongs()

    // Open cue player with animation
    this.openCuePlayer()

    // Auto-play
    setTimeout(() => {
      this.isPlaying = true
      this.updatePlayStates()
      this.updateVisualizer()
      this.updateWaveforms()
    }, 500)
  }

  openCuePlayer() {
    this.songsView.style.display = "none"
    this.cueView.style.display = "block"

    // Animate in
    this.cueView.style.opacity = "0"
    this.cueView.style.transform = "translateY(20px)"

    setTimeout(() => {
      this.cueView.style.transition = "all 0.5s ease"
      this.cueView.style.opacity = "1"
      this.cueView.style.transform = "translateY(0)"
    }, 10)
  }

  closeCuePlayer() {
    // Animate out
    this.cueView.style.opacity = "0"
    this.cueView.style.transform = "translateY(20px)"

    setTimeout(() => {
      this.cueView.style.display = "none"
      this.songsView.style.display = "block"
      this.cueView.style.transition = ""
    }, 300)
  }

  animateCueUpdate(newTrack) {
    const cueInfo = document.getElementById("currentTrackInfo")

    // Fade out
    cueInfo.style.opacity = "0"
    cueInfo.style.transform = "translateY(20px)"

    setTimeout(() => {
      // Update content
      this.currentTrackTitle.textContent = newTrack.title
      this.currentTrackArtist.textContent = newTrack.artist

      // Fade in
      cueInfo.style.opacity = "1"
      cueInfo.style.transform = "translateY(0)"

      // Add glow effect to album art
      this.albumArt.classList.add("playing")

      // Update visualizer
      this.updateVisualizer()
    }, 150)
  }

  updateVisualizer() {
    const visualizerDots = document.querySelector(".visualizer-dots")
    if (visualizerDots) {
      visualizerDots.style.animationDuration = this.isPlaying ? "15s" : "20s"
    }
  }

  togglePlay() {
    if (this.currentTrack) {
      this.isPlaying = !this.isPlaying
      this.updatePlayStates()
      this.updateVisualizer()
      this.updateWaveforms()
    }
  }

  updatePlayStates() {
    // Update all play buttons
    this.trackItems.forEach((item, index) => {
      const playBtn = item.querySelector(".play-btn i")

      if (index === this.currentTrackIndex) {
        playBtn.className = this.isPlaying ? "fas fa-pause" : "fas fa-play"
        item.classList.toggle("playing", this.isPlaying)
      } else {
        playBtn.className = "fas fa-play"
        item.classList.remove("playing")
      }
    })

    // Update album art
    this.albumArt.classList.toggle("playing", this.isPlaying)
  }

  toggleCrossfade() {
    this.crossfadeEnabled = !this.crossfadeEnabled
    this.crossfadeBtn.classList.toggle("active", this.crossfadeEnabled)
    this.crossfadeIndicator.classList.toggle("active", this.crossfadeEnabled)

    this.showNotification(
      `Crossfade ${this.crossfadeEnabled ? "enabled" : "disabled"}`,
      this.crossfadeEnabled ? "success" : "info",
    )
  }

  toggleBinauralBeats() {
    this.binauralBeatsEnabled = this.binauralToggle.checked

    // Show notification
    this.showNotification(
      `Binaural Beats ${this.binauralBeatsEnabled ? "enabled" : "disabled"}`,
      this.binauralBeatsEnabled ? "success" : "info",
    )
  }

  toggleSleepTimer() {
    this.sleepTimerActive = !this.sleepTimerActive
    this.timerToggle.classList.toggle("active", this.sleepTimerActive)
    this.timerToggle.textContent = this.sleepTimerActive ? "ON" : "OFF"

    if (this.sleepTimerActive && this.sleepTimerMinutes > 0) {
      this.startSleepTimer()
    } else {
      this.stopSleepTimer()
    }
  }

  setSleepTimer(minutes) {
    if (minutes === "custom") {
      const customMinutes = prompt("Enter minutes:")
      if (customMinutes && !isNaN(customMinutes)) {
        this.sleepTimerMinutes = Number.parseInt(customMinutes)
      }
    } else {
      this.sleepTimerMinutes = Number.parseInt(minutes)
    }

    // Update active button
    document.querySelectorAll(".timer-btn").forEach((btn) => {
      btn.classList.remove("active")
    })
    event.target.classList.add("active")

    if (this.sleepTimerActive) {
      this.startSleepTimer()
    }
  }

  startSleepTimer() {
    let remainingSeconds = this.sleepTimerMinutes * 60

    this.sleepTimerInterval = setInterval(() => {
      remainingSeconds--

      const minutes = Math.floor(remainingSeconds / 60)
      const seconds = remainingSeconds % 60

      document.querySelector(".timer-countdown").textContent =
        `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`

      if (remainingSeconds <= 0) {
        this.executeSleepTimer()
      }
    }, 1000)
  }

  stopSleepTimer() {
    if (this.sleepTimerInterval) {
      clearInterval(this.sleepTimerInterval)
    }
    document.querySelector(".timer-countdown").textContent = "--:--"
  }

  executeSleepTimer() {
    // Gradually fade out volume
    let currentVolume = this.volume
    const fadeInterval = setInterval(() => {
      currentVolume -= 0.05
      if (currentVolume <= 0) {
        currentVolume = 0
        this.isPlaying = false
        this.updatePlayStates()
        clearInterval(fadeInterval)
        this.showNotification("Sleep timer activated - Music paused", "info")
      }
    }, 1000)

    this.stopSleepTimer()
    this.sleepTimerActive = false
    this.timerToggle.classList.remove("active")
    this.timerToggle.textContent = "OFF"
  }

  toggleAudioEffect(btn) {
    btn.classList.toggle("active")
    const effect = btn.id.replace("Btn", "")

    this.showNotification(`${effect} ${btn.classList.contains("active") ? "enabled" : "disabled"}`, "success")
  }

  toggleLike(btn, index) {
    const icon = btn.querySelector("i")
    const isLiked = icon.classList.contains("fas")

    if (isLiked) {
      icon.className = "far fa-heart"
      btn.classList.remove("liked")
    } else {
      icon.className = "fas fa-heart"
      btn.classList.add("liked")
    }

    // Animate heart
    btn.style.transform = "scale(1.3)"
    setTimeout(() => {
      btn.style.transform = ""
    }, 200)
  }

  openKaraokeMode() {
    this.karaokeMode = true
    this.karaokeOverlay.classList.add("active")
    this.startKaraokeLyrics()
  }

  closeKaraokeMode() {
    this.karaokeMode = false
    this.karaokeOverlay.classList.remove("active")
  }

  startKaraokeLyrics() {
    const karaokeLines = document.querySelectorAll(".karaoke-overlay .lyric-line")
    let currentLine = 0

    const interval = setInterval(() => {
      if (!this.karaokeMode) {
        clearInterval(interval)
        return
      }

      karaokeLines.forEach((line) => line.classList.remove("karaoke-active"))
      if (karaokeLines[currentLine]) {
        karaokeLines[currentLine].classList.add("karaoke-active")
      }

      currentLine = (currentLine + 1) % karaokeLines.length
    }, 3000)
  }

  openSocialRoom() {
    this.socialRoomActive = true
    this.socialRoomOverlay.classList.add("active")
  }

  closeSocialRoom() {
    this.socialRoomActive = false
    this.socialRoomOverlay.classList.remove("active")
  }

  toggleVoiceControl() {
    this.voiceControlActive = !this.voiceControlActive

    if (this.voiceControlActive) {
      this.voiceIndicator.classList.add("active")
      this.startVoiceRecognition()
    } else {
      this.voiceIndicator.classList.remove("active")
      this.stopVoiceRecognition()
    }
  }

  startVoiceRecognition() {
    // Simulate voice recognition
    setTimeout(() => {
      this.voiceIndicator.classList.remove("active")
      this.voiceControlActive = false
      this.showNotification('Voice command: "Play next song"', "success")
      // Simulate next track
      setTimeout(() => {
        const nextIndex = (this.currentTrackIndex + 1) % this.tracks.length
        this.selectTrackWithAnimation(nextIndex)
      }, 1000)
    }, 3000)
  }

  stopVoiceRecognition() {
    // Stop voice recognition
  }

  createRipple(button, event) {
    const ripple = button.querySelector(".btn-ripple")
    const rect = button.getBoundingClientRect()
    const size = Math.max(rect.width, rect.height)
    const x = event.clientX - rect.left - size / 2
    const y = event.clientY - rect.top - size / 2

    ripple.style.width = ripple.style.height = size + "px"
    ripple.style.left = x + "px"
    ripple.style.top = y + "px"
    ripple.style.transform = "scale(0)"

    // Trigger animation
    setTimeout(() => {
      ripple.style.transform = "scale(1)"
    }, 10)

    setTimeout(() => {
      ripple.style.transform = "scale(0)"
    }, 600)
  }

  initializeParticles() {
    const container = document.getElementById("particleContainer")

    setInterval(() => {
      if (this.isPlaying) {
        const particle = document.createElement("div")
        particle.className = "particle"
        particle.style.left = Math.random() * 100 + "%"
        particle.style.animationDuration = Math.random() * 10 + 15 + "s"
        container.appendChild(particle)

        setTimeout(() => {
          particle.remove()
        }, 25000)
      }
    }, 3000)
  }

  initializeWaveforms() {
    const canvases = document.querySelectorAll(".waveform-canvas")

    canvases.forEach((canvas, index) => {
      this.drawWaveform(canvas, false)
    })
  }

  drawWaveform(canvas, isActive = false) {
    const ctx = canvas.getContext("2d")
    const width = canvas.width
    const height = canvas.height

    ctx.clearRect(0, 0, width, height)

    const bars = 40
    const barWidth = width / bars

    for (let i = 0; i < bars; i++) {
      const barHeight = Math.random() * height * 0.8 + height * 0.1
      const x = i * barWidth
      const y = (height - barHeight) / 2

      const gradient = ctx.createLinearGradient(0, 0, 0, height)
      if (isActive && this.isPlaying) {
        gradient.addColorStop(0, "rgba(102, 126, 234, 0.8)")
        gradient.addColorStop(0.5, "rgba(102, 126, 234, 1)")
        gradient.addColorStop(1, "rgba(118, 75, 162, 0.8)")
      } else {
        gradient.addColorStop(0, "rgba(160, 174, 192, 0.4)")
        gradient.addColorStop(0.5, "rgba(160, 174, 192, 0.6)")
        gradient.addColorStop(1, "rgba(160, 174, 192, 0.4)")
      }

      ctx.fillStyle = gradient
      ctx.fillRect(x, y, barWidth - 1, barHeight)
    }
  }

  updateWaveforms() {
    const canvases = document.querySelectorAll(".waveform-canvas")

    if (this.isPlaying && this.currentTrackIndex >= 0) {
      const animateWaveform = () => {
        canvases.forEach((canvas, index) => {
          this.drawWaveform(canvas, index === this.currentTrackIndex)
        })

        if (this.isPlaying) {
          setTimeout(() => requestAnimationFrame(animateWaveform), 100)
        }
      }
      animateWaveform()
    }
  }

  initializeGestureControls() {
    let startY = 0
    let startX = 0

    this.gestureArea.addEventListener("touchstart", (e) => {
      startY = e.touches[0].clientY
      startX = e.touches[0].clientX
    })

    this.gestureArea.addEventListener("touchend", (e) => {
      const endY = e.changedTouches[0].clientY
      const endX = e.changedTouches[0].clientX
      const diffY = startY - endY
      const diffX = startX - endX

      if (Math.abs(diffY) > Math.abs(diffX)) {
        if (diffY > 50) {
          // Swipe up - volume up
          this.showNotification("Volume up", "info")
        } else if (diffY < -50) {
          // Swipe down - volume down
          this.showNotification("Volume down", "info")
        }
      } else {
        if (diffX > 50) {
          // Swipe left - previous track
          const prevIndex = this.currentTrackIndex > 0 ? this.currentTrackIndex - 1 : this.tracks.length - 1
          this.selectTrackWithAnimation(prevIndex)
        } else if (diffX < -50) {
          // Swipe right - next track
          const nextIndex = (this.currentTrackIndex + 1) % this.tracks.length
          this.selectTrackWithAnimation(nextIndex)
        }
      }
    })

    // Click to play/pause
    this.gestureArea.addEventListener("click", () => {
      this.togglePlay()
    })
  }

  updateTrackStates() {
    this.trackItems.forEach((item, index) => {
      item.classList.toggle("active", index === this.currentTrackIndex)
    })
  }

  updateCurrentTrackDisplay() {
    if (this.currentTrack) {
      this.currentTrackTitle.textContent = this.currentTrack.title
      this.currentTrackArtist.textContent = this.currentTrack.artist
      this.totalTimeEl.textContent = this.currentTrack.duration
    }
  }

  startTimeUpdate() {
    setInterval(() => {
      if (this.isPlaying && this.currentTrack) {
        this.currentTime += 1
        if (this.currentTime >= this.totalTime) {
          this.currentTime = 0
          // Auto next track
          const nextIndex = (this.currentTrackIndex + 1) % this.tracks.length
          this.selectTrackWithAnimation(nextIndex)
        }
      }

      this.updateProgressBar()
      this.updateLyrics()
    }, 1000)

    // Update time display
    setInterval(() => {
      const now = new Date()
      const timeElements = document.querySelectorAll("#currentTime")
      timeElements.forEach((el) => {
        if (el && el.textContent.includes(":") && el.textContent.includes("M")) {
          el.textContent = now.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })
        }
      })
    }, 1000)
  }

  updateProgressBar() {
    if (this.totalTime > 0) {
      const progress = (this.currentTime / this.totalTime) * 100
      this.progressFill.style.width = progress + "%"

      const minutes = Math.floor(this.currentTime / 60)
      const seconds = this.currentTime % 60
      this.currentTimeEl.textContent = `${minutes}:${seconds.toString().padStart(2, "0")}`
    }
  }

  updateLyrics() {
    // Simulate lyrics progression
    if (this.currentTrack) {
      const lyricTimes = [0, 30, 60, 90, 120, 150, 180]
      let activeLine = 0

      for (let i = 0; i < lyricTimes.length; i++) {
        if (this.currentTime >= lyricTimes[i]) {
          activeLine = i
        }
      }

      this.lyricLines.forEach((line, index) => {
        line.classList.toggle("active", index === activeLine)
      })
    }
  }

  seekTo(event) {
    if (this.currentTrack) {
      const progressBar = event.currentTarget
      const rect = progressBar.getBoundingClientRect()
      const percent = (event.clientX - rect.left) / rect.width

      this.currentTime = Math.floor(percent * this.totalTime)
      this.updateProgressBar()
    }
  }

  navigateToSection(item) {
    // Remove active from all items
    document.querySelectorAll(".sidebar-nav li").forEach((li) => {
      li.classList.remove("active")
    })

    // Add active to clicked item
    item.classList.add("active")

    // Animate navigation
    item.style.transform = "translateX(8px)"
    setTimeout(() => {
      item.style.transform = ""
    }, 200)
  }

  handleQueueAction(btn) {
    const action = btn.classList.contains("move-up") ? "move-up" : "remove"
    const queueItem = btn.closest(".queue-item")

    if (action === "move-up") {
      // Animate move up
      queueItem.style.transform = "translateY(-10px)"
      setTimeout(() => {
        queueItem.style.transform = ""
      }, 300)
    } else {
      // Animate remove
      queueItem.style.opacity = "0"
      queueItem.style.transform = "translateX(100px)"
      setTimeout(() => {
        queueItem.remove()
      }, 300)
    }
  }

  handleKeyboardShortcuts(event) {
    if (event.target.tagName === "INPUT") return

    switch (event.code) {
      case "Space":
        event.preventDefault()
        this.togglePlay()
        break
      case "ArrowLeft":
        event.preventDefault()
        if (this.currentTrackIndex >= 0) {
          const prevIndex = this.currentTrackIndex > 0 ? this.currentTrackIndex - 1 : this.tracks.length - 1
          this.selectTrackWithAnimation(prevIndex)
        }
        break
      case "ArrowRight":
        event.preventDefault()
        if (this.currentTrackIndex >= 0) {
          const nextIndex = (this.currentTrackIndex + 1) % this.tracks.length
          this.selectTrackWithAnimation(nextIndex)
        }
        break
      case "KeyK":
        event.preventDefault()
        this.openKaraokeMode()
        break
      case "KeyV":
        event.preventDefault()
        this.toggleVoiceControl()
        break
      case "KeyC":
        event.preventDefault()
        this.toggleCrossfade()
        break
      case "Escape":
        if (this.karaokeMode) this.closeKaraokeMode()
        if (this.socialRoomActive) this.closeSocialRoom()
        if (this.cueView.style.display !== "none") this.closeCuePlayer()
        break
    }
  }

  showNotification(message, type = "info") {
    const notification = document.createElement("div")
    notification.className = `notification ${type}`
    notification.innerHTML = `
      <div class="notification-content">
        <i class="fas fa-${type === "success" ? "check" : "info"}"></i>
        <span>${message}</span>
      </div>
    `

    notification.style.cssText = `
      position: fixed;
      top: 80px;
      right: 20px;
      background: rgba(255, 255, 255, 0.95);
      color: #2d3748;
      padding: 16px 20px;
      border-radius: 12px;
      z-index: 10000;
      animation: slideInRight 0.3s ease-out;
      border-left: 4px solid ${type === "success" ? "#48bb78" : "#4299e1"};
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
    `

    document.body.appendChild(notification)

    setTimeout(() => {
      notification.style.animation = "slideOutRight 0.3s ease-out"
      setTimeout(() => notification.remove(), 300)
    }, 3000)
  }

  updateNextSongs() {
    if (!this.nextSongsList) return

    // Clear existing next songs
    this.nextSongsList.innerHTML = ""

    // Get next 3 songs
    const nextSongs = []
    for (let i = 1; i <= 3; i++) {
      const nextIndex = (this.currentTrackIndex + i) % this.tracks.length
      nextSongs.push({ ...this.tracks[nextIndex], position: i })
    }

    // Create next song items
    nextSongs.forEach((song) => {
      const nextSongItem = document.createElement("div")
      nextSongItem.className = "next-song-item"
      nextSongItem.innerHTML = `
        <div class="next-song-number">${song.position}</div>
        <div class="next-song-info">
          <h4>${song.title}</h4>
          <p>${song.artist}</p>
        </div>
        <div class="next-song-duration">${song.duration}</div>
      `

      nextSongItem.addEventListener("click", () => {
        const targetIndex = this.tracks.findIndex((t) => t.id === song.id)
        this.selectTrackWithAnimation(targetIndex)
      })

      this.nextSongsList.appendChild(nextSongItem)
    })
  }
}

// Initialize the advanced music player
document.addEventListener("DOMContentLoaded", () => {
  const player = new AdvancedMusicPlayer()

  // Add notification animations
  const style = document.createElement("style")
  style.textContent = `
    @keyframes slideInRight {
      from {
        transform: translateX(100%);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }
    
    @keyframes slideOutRight {
      from {
        transform: translateX(0);
        opacity: 1;
      }
      to {
        transform: translateX(100%);
        opacity: 0;
      }
    }
    
    .notification-content {
      display: flex;
      align-items: center;
      gap: 12px;
    }
  `
  document.head.appendChild(style)

  // Initialize with welcome message
  setTimeout(() => {
    player.showNotification("Welcome to BeatSync Light! ✨", "success")
  }, 1000)
})
