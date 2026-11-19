# EchoinWhispr Mobile — iOS 27 Liquid Glass Visual Architecture

## 1. Executive Summary & Design Vision
- **Design Paradigm**: **iOS 27 Liquid Glass (Futuristic Fluid Cyber-Minimalism)**.
- **Reference Baseline**: Telegram iOS architecture fused with iOS 27 Liquid Glass material physics.
- **Visual Aesthetic**:
  - **Pitch Obsidian Void** (`#030305`): Pure black deep-space canvas.
  - **Liquid Glass Materials**: Multi-layered viscous glass surfaces with specular rim lighting, subtle refraction borders, and internal light dispersion.
  - **Fluid Caustics & Neon Fringing**: Electric Sky Blue (`#0ea5e9`) and Hyper Magenta (`#E000FF`) light refraction running through glass edges.
  - **Floating Fluid Dock**: Detached liquid pill island navigation with morphing active bubble.
  - **Viscous Tactile Physics**: Fluid spring response, elastic recoil, and liquid touch feedback.

---

## 2. iOS 27 Liquid Glass Token Architecture

### Liquid Color & Light Refraction Tokens
| Token | Value | Role / Usage |
| :--- | :--- | :--- |
| `void-black` | `#030305` | Deep infinite dark root canvas |
| `liquid-surface-thin` | `rgba(255, 255, 255, 0.03)` | Subtle background glass panels |
| `liquid-surface-thick`| `rgba(255, 255, 255, 0.07)` | Elevated cards, dialogs, and popovers |
| `liquid-rim-highlight`| `rgba(255, 255, 255, 0.22)` | Top-left specular rim reflection (light source) |
| `liquid-rim-shadow` | `rgba(0, 0, 0, 0.55)` | Bottom-right refracted dark border edge |
| `caustic-blue` | `#0ea5e9` | Primary liquid refraction, active states, transmission glow |
| `caustic-magenta` | `#E000FF` | Mystery whisper refraction, encrypted locks, resonance |
| `liquid-glow-blue` | `rgba(14, 165, 233, 0.25)` | Diffused cyan/blue edge halo on focused cards |
| `liquid-glow-magenta`| `rgba(224, 0, 255, 0.25)` | Diffused magenta edge halo on mystery actions |
| `text-pure` | `#ffffff` | Primary text with 100% optical clarity |
| `text-subtle` | `#94a3b8` | Secondary metadata, timestamps, fluid tags |
| `text-hollow` | `#475569` | Unfilled counters, subtle disabled states |

### Material & Physics Tokens
- **Surface Elevation**: Multi-pass backdrop blur with gradient rim strokes simulating 3D liquid curvature.
- **Curvature Radii**:
  - Floating Liquid Dock: `9999px` (Full organic pill)
  - Liquid Glass Cards: `24px` to `28px` organic squircle
  - Segmented Controls: `16px` viscous pill buttons
  - Chat Bubbles: `22px` rounded fluid containers with tapered organic tail
- **Fluid Spring Tuning (Reanimated)**:
  - `mass`: 0.8
  - `damping`: 14
  - `stiffness`: 180 (quick, fluid, gelatinous snap)

---

## 3. Screen-by-Screen iOS 27 Liquid Glass Mapping

### 1. Feed / Whisper Hub (`Mobile/app/(tabs)/index.tsx`)
- **Header**: Floating liquid glass pill banner with search lens, live network pulse orb, and subtle status badge.
- **Active Chamber Orbs**: Horizontal carousel of fluid circular glass avatars surrounded by rotating caustic neon aura rings.
- **Hero Whisper Card**: Floating liquid glass slab with top specular refraction, caustic cyan rim glow, responsive quote layout, and "Respond Anonymously" liquid button.
- **Liquid Action Pill**: Detached floating pill bar with 3 fluid glass icons (New Whisper, Echo Chambers, Decrypt Inbox).
- **Whisper Stream**: Fluid glass cards featuring subtle internal gradient dispersion, timeago stamps, and glowing reaction capsules.

### 2. Encrypted Inbox (`Mobile/app/(tabs)/inbox.tsx`)
- **List Canvas**: Inset grouped liquid glass cards with micro-dividers.
- **Transmission Cells**: Secret encrypted padlock icon glowing with refracted magenta light, sender alias, unread counter badge floating in a liquid pill.
- **Unmask & Decrypt Sheet**: Liquid glass modal with interactive pull-to-decrypt fluid dissipation effect that clears obfuscation like water washing over frosted glass.

### 3. Whisper Composer (`Mobile/app/(tabs)/compose.tsx`)
- **Mode Switcher**: Viscous segmented glass track with a sliding liquid neon pill ("Target" vs "Mystery").
- **Composer Basin**: Deep glass basin with live animated circular SVG progress ring (280 chars) that pulses as character limit approaches.
- **Self-Destruct Capsule**: Fluid selector pill (1h, 24h, 7d, Burn on Read) with countdown animation.
- **Transmit Action**: High-gloss liquid neon button with internal specular sheen and haptic pulse.

### 4. Echo Chambers Directory (`Mobile/app/(tabs)/chambers.tsx`)
- **Filter Rail**: Horizontal liquid glass chips that morph and glow when active.
- **Chamber Slabs**: Grouped liquid glass slabs with room icon, category tag, real-time occupancy bar (`1/50`), and lock glyph.
- **Floating Command Button**: Detached glowing glass FAB to instantly join via secret code or deploy a new chamber.

### 5. Echo Chamber Live Chat (`Mobile/app/chamber/[id].tsx`)
- **Header**: Liquid glass top island displaying chamber title, online pulse dot, and options trigger.
- **Message Bubbles**:
  - Incoming: Deep fluid glass with thin top specular rim highlight and cyber persona color tag.
  - Outgoing: Rich electric blue liquid glass with glowing gradient edge and double-check read receipts.
- **Reaction Rail**: Floating horizontal liquid bubble bar with bouncy animated emoji reactions.
- **Dock**: Floating liquid glass input bar with attachment clip and spring-loaded send trigger.

### 6. Operative Identity (`Mobile/app/(tabs)/profile.tsx`)
- **Header Slab**: Liquid glass profile card with glowing caustic avatar orb, operative handle `@whisper_node`, and mesh rating.
- **Resonance Grid**: Tactile liquid mood buttons (Reflective, Calm, Thoughtful, Curious, Vent, Restless) with reactive neon border illumination.
- **Hardware Enclave Status**: Grouped liquid glass rows displaying active encryption layers and security protocols with status capsules.

### 7. Authentication Flow (`Mobile/app/auth/sign-in.tsx`, `sign-up.tsx`)
- **Auth Shell**: Centered liquid glass capsule floating over deep void black with glowing cryptographic key emblem.
- **Fluid Inputs**: Inset glass fields with reactive rim lighting on focus.
- **Submit**: Glowing liquid glass action button with smooth loading state.
