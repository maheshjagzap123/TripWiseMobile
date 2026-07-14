# 🌍 TripWise Mobile

> Your ultimate companion for stress-free group travel planning and expense management

[![Platform](https://img.shields.io/badge/platform-iOS%20%7C%20Android%20%7C%20Web-blue)]()
[![React Native](https://img.shields.io/badge/React%20Native-0.81-blue)]()
[![Expo](https://img.shields.io/badge/Expo-SDK%2054-black)]()
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue)]()
[![License](https://img.shields.io/badge/license-MIT-green)]()

---

## 📱 What is TripWise?

TripWise Mobile is a cross-platform travel planning and expense management application that simplifies group travel coordination. Say goodbye to spreadsheets and awkward money conversations – TripWise handles everything from trip planning to expense splitting with elegance and ease.

### ✨ Key Highlights

- 🔐 **Passwordless Login** - Secure OTP-based authentication
- 💰 **Smart Expense Splitting** - Fair and transparent cost distribution
- 🎯 **Real-Time Tracking** - Keep everyone on the same page
- 🌙 **Beautiful Design** - Modern UI with light and dark themes
- 📱 **Cross-Platform** - One app for iOS, Android, and Web
- 🚀 **Fast & Responsive** - Built with performance in mind

---

## 🎬 Quick Demo

### User Flow
```
Welcome → Login (OTP) → Complete Profile → Trip Dashboard → Create Trip → Add Expenses → Settle Up
```

### Screenshots
*(Add screenshots here in the future)*

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v20.19.x or higher)
- npm or yarn
- Expo CLI
- iOS Simulator (Mac) or Android Studio (for mobile development)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/maheshjagzap123/TripWiseMobile.git
   cd TripWiseMobile
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment**
   - Create Supabase project at [supabase.com](https://supabase.com)
   - Update credentials in `src/lib/supabase.ts`

4. **Start development server**
   ```bash
   # Start Expo development server
   npm start

   # Run on specific platforms
   npm run android  # Android
   npm run ios      # iOS
   npm run web      # Web browser
   ```

### Running on Web

```bash
# Export for production
npx expo export --platform web

# Serve locally
npx serve dist -l 8081
```

---

## 🏗️ Project Structure

```
TripWiseMobile/
├── src/
│   ├── assets/           # Images, illustrations
│   ├── components/       # Reusable UI components
│   │   ├── dashboard/    # Dashboard-specific components
│   │   ├── Button.tsx
│   │   ├── TextField.tsx
│   │   └── ...
│   ├── context/          # React Context providers
│   │   └── AuthContext.tsx
│   ├── navigation/       # Navigation configuration
│   │   ├── AppNavigator.tsx
│   │   └── types.ts
│   ├── screens/          # App screens
│   │   ├── WelcomeScreen.tsx
│   │   ├── LoginScreen.tsx
│   │   ├── TripDashboardScreen.tsx
│   │   └── ...
│   ├── services/         # API services
│   │   ├── auth.ts
│   │   ├── trips.ts
│   │   └── expenses.ts
│   ├── theme/            # Theme configuration
│   │   └── ThemeContext.tsx
│   ├── utils/            # Utility functions
│   │   ├── webStyles.ts
│   │   └── webAlert.ts
│   └── lib/              # External library configs
│       └── supabase.ts
├── web/                  # Web-specific files
│   └── index.html
├── App.tsx               # Root component
├── app.json              # Expo configuration
├── package.json
└── tsconfig.json
```

---

## 🎨 Features

### ✅ Implemented

#### Authentication & Onboarding
- [x] Welcome screen with animations
- [x] Email/Phone OTP login
- [x] OTP verification with timer
- [x] Complete profile setup
- [x] Avatar selection
- [x] Theme toggle (Light/Dark)

#### User Management
- [x] User profile dashboard
- [x] View account details
- [x] Travel preferences
- [x] Interest tags
- [x] Logout functionality

#### Trip Management
- [x] Trip dashboard with statistics
- [x] Create new trips
- [x] View trip list
- [x] Trip status tracking
- [x] Search functionality
- [x] Pull-to-refresh

#### Cross-Platform Support
- [x] iOS native app
- [x] Android native app
- [x] Web browser support
- [x] Responsive design
- [x] Web scrolling optimizations

### 🚧 In Progress

- [ ] Full expense management
- [ ] Member invitations
- [ ] Settlement system
- [ ] Trip details view
- [ ] Photo uploads

### 📅 Planned

- [ ] Real-time collaboration
- [ ] Push notifications
- [ ] Itinerary builder
- [ ] Analytics dashboard
- [ ] Payment integrations
- [ ] Multi-language support

See [PROJECT_OVERVIEW.md](./PROJECT_OVERVIEW.md) for complete roadmap.

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: React Native with Expo SDK 54
- **Language**: TypeScript
- **Navigation**: React Navigation v7
- **Forms**: React Hook Form + Zod validation
- **Icons**: Lucide React Native
- **Storage**: AsyncStorage

### Backend
- **Authentication**: Supabase Auth
- **Database**: PostgreSQL (via Supabase)
- **API**: Supabase Edge Functions
- **Real-time**: Supabase Realtime
- **Storage**: Supabase Storage

### Development Tools
- **Version Control**: Git & GitHub
- **Package Manager**: npm
- **Code Quality**: ESLint, Prettier
- **Type Checking**: TypeScript

---

## 📖 Documentation

- [📋 Project Overview](./PROJECT_OVERVIEW.md) - Complete project documentation
- [🎯 Features & Roadmap](./PROJECT_OVERVIEW.md#-current-features-implemented)
- [🔐 Security & Privacy](./PROJECT_OVERVIEW.md#-security--privacy)
- [🤝 Contributing Guidelines](./CONTRIBUTING.md) *(coming soon)*

---

## 🧪 Testing

### Run Tests
```bash
# Unit tests
npm test

# E2E tests (coming soon)
npm run test:e2e
```

### Test Credentials

For development/testing:
- **Mock OTP for existing user**: `111111`
- **Mock OTP for new user**: `222222`

---

## 🐛 Known Issues

- Web platform: AsyncStorage requires fallback for older browsers
- React Native 0.81 + React 19: Some peer dependency warnings
- Alert dialogs on web use browser native alerts (improved with Snackbar)

See [Issues](https://github.com/maheshjagzap123/TripWiseMobile/issues) for complete list.

---

## 🤝 Contributing

We welcome contributions! Here's how you can help:

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Commit your changes**
   ```bash
   git commit -m 'Add some amazing feature'
   ```
4. **Push to the branch**
   ```bash
   git push origin feature/amazing-feature
   ```
5. **Open a Pull Request**

### Development Guidelines

- Follow TypeScript best practices
- Use existing components and patterns
- Write clean, self-documenting code
- Test on iOS, Android, and Web before submitting
- Update documentation as needed

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](./LICENSE) file for details.

---

## 👥 Team

**Developer**: Mahesh Jagzap  
**Contact**: [GitHub](https://github.com/maheshjagzap123)

---

## 🙏 Acknowledgments

Special thanks to:
- React Native & Expo teams for amazing frameworks
- Supabase for powerful backend infrastructure
- Open source community for inspiration and tools
- All contributors and testers

---

## 📞 Support

Need help? We're here for you!

- 📧 **Email**: *(Add your support email)*
- 🐛 **Bug Reports**: [GitHub Issues](https://github.com/maheshjagzap123/TripWiseMobile/issues)
- 💬 **Discussions**: [GitHub Discussions](https://github.com/maheshjagzap123/TripWiseMobile/discussions)
- 📖 **Documentation**: [Project Overview](./PROJECT_OVERVIEW.md)

---

## 🌟 Star Us!

If you find TripWise useful, please consider giving us a ⭐ on GitHub. It helps us reach more travelers!

---

## 📈 Project Status

**Current Version**: 1.0.0  
**Status**: ✅ MVP Complete - Active Development  
**Last Updated**: January 2025

### Quick Stats
- ✅ 10+ Screens Implemented
- ✅ 3 Platforms Supported (iOS, Android, Web)
- ✅ Passwordless Authentication
- ✅ Trip Management Core
- 🚧 Expense Splitting (In Progress)
- 📅 Advanced Features (Planned)

---

## 🗺️ Roadmap Highlights

### 2025 Q1
- ✅ MVP Launch
- ✅ Cross-platform support
- ✅ Core authentication

### 2025 Q2
- 🔄 Full expense management
- 🔄 Settlement system
- 🔄 Member collaboration

### 2025 Q3
- 📅 Analytics & insights
- 📅 Payment integrations
- 📅 Real-time features

### 2025 Q4
- 📅 AI recommendations
- 📅 Premium features
- 📅 Enterprise tier

See [full roadmap](./PROJECT_OVERVIEW.md#-roadmap-summary) for details.

---

<div align="center">

**Made with ❤️ for travelers everywhere**

[⬆ Back to Top](#-tripwise-mobile)

</div>
