# Team Retro Tool - Prototype

A gamified, collaborative retro tool for the Product Team (Price & Promo).

## Features (Prototype v1)

✅ **Setup Screen** - Enter facilitator name and start the retro
✅ **Journey Map** - Visual progress through all 9 retro sections
✅ **Opening Section** - Check-in question with real-time responses
✅ **Albert Heijn Design System** - Full AH brand colors and styling
✅ **State Management** - Zustand store ready for real-time features
✅ **Responsive Layout** - Works on desktop, tablet, mobile

## Running the App

```bash
cd ~/team-retro-app
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Next Steps - Full App Development

### Immediate (Sections to build):
1. **Looking Back** - Silent reflection + collaborative clustering
2. **Team Value** - Useful/Unhelpful sticky notes with voting
3. **Collaboration Map** - Drag-and-drop topic categorization
4. **Rhythm Reset** - Keep/Change/Stop/Start activity review
5. **Commitments** - Brainstorm, voting, commitment builder, confidence voting
6. **Accountability** - Check-in dates and early warning system
7. **Closing** - Final reflection and summary export

### Real-time Collaboration (with Supabase):
- [ ] Multi-user presence (see who's online)
- [ ] Live updates (see responses appear in real-time)
- [ ] Collaborative dragging (see others moving items)
- [ ] Anonymous mode option
- [ ] Persistence (save and resume sessions)

### Export & Reports:
- [ ] Email summary generation
- [ ] PDF export of all decisions
- [ ] PowerPoint-ready format
- [ ] Calendar integration for commitments

### Polish:
- [ ] Animations (Framer Motion)
- [ ] Confetti celebration on completion
- [ ] Timer per section
- [ ] Facilitator dashboard
- [ ] Participant management

## Tech Stack

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling (via AH design tokens)
- **Zustand** - State management
- **Supabase** (ready to add) - Real-time database
- **Framer Motion** (installed) - Animations
- **Lucide React** (installed) - Icons

## Design System

Using official Albert Heijn Pantry design tokens:
- AH Blue (#00ade6) for primary actions
- AH typography (Inter font)
- AH elevation/shadows
- AH feedback colors for success/warning/error states

## Project Structure

```
team-retro-app/
├── app/
│   ├── globals.css       # Global styles + AH theme
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Main retro interface
├── components/
│   ├── JourneyMap.tsx    # Progress sidebar
│   └── sections/         # Individual section components
│       └── OpeningSection.tsx
├── config/
│   └── brand.ts          # AH design tokens
├── store/
│   └── retroStore.ts     # Zustand state management
└── types/
    └── retro.ts          # TypeScript interfaces
```

## Development Roadmap

### Phase 1: Core Sections (Current)
Build out all 9 sections with basic functionality

### Phase 2: Real-time Collaboration
Add Supabase for multi-user real-time features

### Phase 3: Export & Integration
Email templates, PDF export, calendar integration

### Phase 4: Polish & Animation
Smooth transitions, celebrations, timer

## Notes

- This is a prototype showing the UI/UX concept
- Currently single-user, but architecture ready for multi-user
- All sections follow the exact format from team-retro-format.md
- Design matches Albert Heijn brand guidelines
