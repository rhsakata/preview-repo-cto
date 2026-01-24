# Product Requirements Document (PRD)
## AAC Communication App for Autistic Children

**Version:** 1.0  
**Date:** January 24, 2025  
**Status:** Draft

---

## 1. Overview

### 1.1 Product Vision
The AAC Communication App is a tablet-optimized web application designed to help children with autism spectrum disorder (ASD) communicate effectively using Augmentative and Alternative Communication (AAC) methods. The app provides intuitive, customizable tools that enable users to express their needs, feelings, wants, and ideas through visual symbols, text, and voice output.

### 1.1.1 Target Language Support
- **Primary Language:** English (US)
- **Planned Localization:** Brazilian Portuguese, Latin American Spanish
- **Rationale:** Starting with English allows for a focused launch, with planned expansion to Portuguese and Spanish markets which have significant populations requiring AAC services.

### 1.1.2 Platform
- **Primary Platform:** Web-based application (Next.js)
- **Target Device:** Tablet devices (iPad, Android tablets)
- **Rationale:** Tablet devices offer the ideal balance of screen real estate for symbols, touch accessibility, and portability. Web-based deployment ensures cross-platform compatibility and easier updates.

### 1.1.3 Key Features
- Customizable symbol library with visual representations
- Text-to-speech voice output in multiple languages
- User-friendly, accessible interface designed for children
- Personalizable communication boards
- Progress tracking for parents and therapists
- Offline functionality
- Multi-user profiles

### 1.2 Problem Statement
Children with autism often face significant challenges in verbal communication, which can lead to frustration, behavioral issues, and social isolation. Traditional AAC solutions can be expensive, complex, or not tailored to individual needs. There is a need for an accessible, affordable, and highly customizable AAC tool that grows with the child.

### 1.3 Value Proposition
The app provides an affordable, intuitive, and highly customizable AAC solution that:
- Empowers children to communicate independently
- Reduces frustration and behavioral challenges
- Supports language development and social interaction
- Provides therapists and parents with tracking tools
- Adapts to each child's unique communication needs

---

## 2. User Personas

### 2.1 Primary User: Child with Autism
**Name:** "Alex" (Age 6-10)

**Goals:**
- Express basic needs (food, bathroom, help)
- Share feelings and preferences
- Communicate with family and peers
- Build vocabulary and communication skills

**Characteristics:**
- Limited verbal communication abilities
- Strong visual processing skills
- Sensory sensitivities (to sound, light, touch)
- Difficulty with abstract concepts
- Preference for predictable, consistent interfaces
- May use gestures or sounds to communicate

**Pain Points:**
- Frustration when unable to communicate needs
- Current AAC devices are too complex
- Generic symbols don't resonate with personal interests
- Difficulty navigating cluttered interfaces

### 2.2 Secondary User: Parent/Caregiver
**Name:** "Sarah" (Parent)

**Goals:**
- Support child's communication development
- Customize the app to match child's interests
- Monitor progress and usage patterns
- Share data with therapists and educators
- Ensure child can use app independently

**Characteristics:**
- Limited technical expertise
- Deep understanding of child's preferences
- Limited time for complex setup
- Concerned about screen time balance

**Pain Points:**
- Current AAC solutions are expensive
- Complex setup processes
- Limited customization options
- No way to track progress

### 2.3 Tertiary User: Speech-Language Pathologist (SLP)
**Name:** "Dr. Maria" (SLP)

**Goals:**
- Customize communication boards for therapy
- Track client progress
- Collaborate with parents
- Assess communication development
- Recommend strategies for home use

**Characteristics:**
- Expert in AAC and autism
- Works with multiple clients
- Needs efficient tools for customization
- Values data-driven approaches

**Pain Points:**
- Time-consuming board creation
- Difficulty sharing resources with families
- Limited integration with assessment tools

### 2.4 Tertiary User: Educator/Special Education Teacher
**Name:** "Mr. James" (Teacher)

**Goals:**
- Support classroom communication
- Integrate AAC into lessons
- Collaborate with therapists and parents
- Create classroom-specific boards

**Pain Points:**
- Need for classroom-specific vocabulary
- Limited time for individual customization
- Difficulty managing multiple student profiles

---

## 3. Functional Requirements

### 3.1 Core AAC Features

#### FR-1: Symbol-Based Communication
**Priority:** P0 (Critical)  
**Description:** Display customizable symbols representing words, phrases, or concepts.

**Requirements:**
- Symbol library with 500+ base symbols
- Support for custom symbol uploads (photos, drawings)
- Categories for organized symbol access (food, activities, feelings, etc.)
- Search functionality for symbols
- Symbol preview before selection
- High-resolution symbol rendering

**Acceptance Criteria:**
- User can select symbols to build messages
- Symbols load within 1 second on tablet devices
- Symbols are clearly visible with high contrast
- Custom symbols can be uploaded and assigned to words

#### FR-2: Text-to-Speech (TTS) Output
**Priority:** P0 (Critical)  
**Description:** Convert selected symbols/text into spoken words.

**Requirements:**
- Support for English US (primary)
- Natural-sounding voice synthesis
- Adjustable speaking rate (0.5x - 2.0x speed)
- Adjustable volume control
- Sentence construction with proper grammar
- Pronunciation editing for specific words

**Acceptance Criteria:**
- TTS activates within 0.5 seconds of symbol selection
- Voice quality is clear and understandable
- Sentences are grammatically correct
- Volume and speed settings persist across sessions

#### FR-3: Message Construction
**Priority:** P0 (Critical)  
**Description:** Build complete messages using symbols and text.

**Requirements:**
- Visual message builder showing selected items
- Support for up to 20 items per message
- Delete individual items from message
- Clear entire message button
- Message preview before speaking
- Save frequently used phrases

**Acceptance Criteria:**
- Users can construct multi-symbol messages
- Message builder displays selected symbols in order
- Users can remove individual symbols
- Frequently used phrases can be saved and recalled

#### FR-4: Customizable Communication Boards
**Priority:** P0 (Critical)  
**Description:** Create personalized layouts of symbols for quick access.

**Requirements:**
- Multiple board layouts (grids, lists)
- Adjustable grid size (2x2 to 6x6)
- Drag-and-drop symbol placement
- Board categories and folders
- Quick-switch between boards
- Import/export board configurations

**Acceptance Criteria:**
- Users can create custom boards with 4-36 symbols
- Boards can be organized into categories
- Drag-and-drop works smoothly on touch devices
- Boards can be saved with custom names

### 3.2 User Management

#### FR-5: User Profiles
**Priority:** P1 (High)  
**Description:** Support multiple users with individual settings.

**Requirements:**
- Create and manage user profiles
- Profile-specific communication boards
- Individual TTS settings per user
- Profile locking with PIN (optional)
- Easy profile switching

**Acceptance Criteria:**
- Multiple users can have separate profiles
- Each profile maintains its own settings
- Profile switching takes less than 3 seconds
- Optional PIN protection prevents unauthorized changes

#### FR-6: Parent/Therapist Dashboard
**Priority:** P1 (High)  
**Description:** Administrative interface for customization and monitoring.

**Requirements:**
- View and edit user profiles
- Customize symbol library
- Create and manage communication boards
- View usage statistics and reports
- Export data for therapy sessions
- Set time limits (optional)

**Acceptance Criteria:**
- Dashboard provides clear navigation to all features
- Changes to profiles and boards save automatically
- Usage reports show daily/weekly/monthly activity
- Data can be exported in CSV format

### 3.3 Advanced Features

#### FR-7: Vocabulary Management
**Priority:** P1 (High)  
**Description:** Organize and manage vocabulary sets.

**Requirements:**
- Pre-built vocabulary sets by category
- Custom vocabulary creation
- Vocabulary sharing between users
- Import vocabulary from external sources
- Vocabulary templates for different ages/abilities

**Acceptance Criteria:**
- Pre-built vocabulary sets cover basic needs
- Custom vocabulary can be created from scratch
- Vocabulary sets can be exported and shared
- Templates available for early, intermediate, advanced users

#### FR-8: Progress Tracking
**Priority:** P2 (Medium)  
**Description:** Monitor user's communication development over time.

**Requirements:**
- Track symbols used frequency
- Track message length over time
- Track session duration
- Track vocabulary expansion
- Visual progress charts
- Progress reports for therapists

**Acceptance Criteria:**
- Usage data collected automatically
- Progress displayed in easy-to-understand charts
- Reports can be generated by date range
- Data used to suggest vocabulary additions

#### FR-9: Offline Mode
**Priority:** P2 (Medium)  
**Description:** Allow app to function without internet connection.

**Requirements:**
- Cache symbols and voice data locally
- Offline communication board access
- Sync data when connection restored
- Visual indicator for offline status

**Acceptance Criteria:**
- All core features work offline
- Data syncs automatically when online
- User clearly informed when offline
- No data loss during offline use

### 3.4 Accessibility Features

#### FR-10: High Contrast Mode
**Priority:** P1 (High)  
**Description:** Provide visual accessibility options.

**Requirements:**
- Toggle high contrast mode
- Adjustable symbol size
- Adjustable spacing between symbols
- Color themes with accessibility in mind

**Acceptance Criteria:**
- High contrast meets WCAG AAA standards
- Symbol sizes can be increased 50-200%
- Spacing can be adjusted independently
- Settings persist across sessions

#### FR-11: Touch Accessibility
**Priority:** P1 (High)  
**Description:** Optimize touch interactions for motor skill variations.

**Requirements:**
- Adjustable touch target size
- Touch-and-hold confirmation for destructive actions
- Gesture support (swipe, tap)
- Palm rejection on tablets
- Reduced motion mode

**Acceptance Criteria:**
- Minimum touch target of 44x44 pixels
- Confirmations for deletion, clearing
- Gestures can be enabled/disabled
- App works with stylus input

---

## 4. Non-Functional Requirements

### 4.1 Performance
**NFR-1:** Symbol loading time must be under 1 second on 3G connections  
**NFR-2:** TTS response time must be under 0.5 seconds from selection to speech  
**NFR-3:** Application must launch in under 3 seconds on tablet devices  
**NFR-4:** Memory usage must not exceed 500MB during normal operation  
**NFR-5:** Support concurrent handling of up to 50 symbols on-screen without lag

### 4.2 Reliability
**NFR-6:** Application uptime target: 99.5%  
**NFR-7:** Data loss tolerance: Zero data loss for user profiles and customizations  
**NFR-8:** Crash rate: Less than 0.1% of sessions  
**NFR-9:** Automatic recovery from network interruptions  
**NFR-10:** Data backup every 24 hours to cloud storage

### 4.3 Security
**NFR-11:** All user data encrypted at rest using AES-256  
**NFR-12:** All data transmission encrypted using TLS 1.3  
**NFR-13:** No third-party tracking without explicit consent  
**NFR-14:** HIPAA-compliant data handling for therapy integration  
**NFR-15:** Regular security audits (quarterly)

### 4.4 Usability
**NFR-16:** Interface must be intuitive for children aged 4-12  
**NFR-17:** WCAG 2.1 AA compliance for accessibility  
**NFR-18:** Support for screen readers (VoiceOver, TalkBack)  
**NFR-19:** Consistent UI patterns across all screens  
**NFR-20:** Maximum 3 taps to access any primary function

### 4.5 Scalability
**NFR-21:** Support 10,000 concurrent users  
**NFR-22:** Support storage of up to 10,000 symbols per user  
**NFR-23:** Horizontal scalability for backend services  
**NFR-24:** Efficient image compression and delivery via CDN

### 4.6 Compatibility
**NFR-25:** Support iOS 14+ and Android 10+  
**NFR-26:** Chrome, Safari, and Firefox browser support  
**NFR-27:** Tablet screen sizes 7" to 13" optimized  
**NFR-28:** Portrait and landscape orientation support

### 4.7 Maintainability
**NFR-29:** Code coverage minimum 80% for automated tests  
**NFR-30:** API documentation for all public endpoints  
**NFR-31:** Version compatibility maintained for 2 major versions  
**NFR-32:** Modular architecture for easy feature additions

---

## 5. Research on Existing Apps in the AAC Space

### 5.1 Competitive Analysis

#### Proloquo2Go
**Overview:** Leading AAC app by AssistiveWare, available on iOS only  
**Price:** $249.99 one-time purchase  
**Key Features:**
- Large symbol library (14,000+ symbols)
- Natural-sounding voices
- Word prediction
- Research-based vocabulary

**Strengths:**
- Comprehensive symbol library
- High-quality voices
- Extensive customization options

**Weaknesses:**
- Very expensive
- iOS only
- Steep learning curve
- Complex interface

**Opportunities for Differentiation:**
- More affordable pricing model
- Cross-platform availability
- Simpler, more child-friendly interface
- Better offline functionality

---

#### TouchChat
**Overview:** AAC app by Silver Kite, available on iOS and Android  
**Price:** $149.99 - $299.99 depending on version  
**Key Features:**
- Multiple vocabulary sets
- Social media integration
- Chat history
- Multiple languages

**Strengths:**
- Cross-platform availability
- Social features
- Multiple language support

**Weaknesses:**
- Still expensive
- Complex interface
- Limited customization compared to competitors

**Opportunities for Differentiation:**
- Lower cost
- Better parental controls
- Enhanced progress tracking
- More intuitive design

---

#### Avaz
**Overview:** AAC app focused on autism, available on iOS and Android  
**Price:** $199.99 one-time purchase  
**Key Features:**
- Picture-supported vocabulary
- Therapy mode for professionals
- Social story features
- Analytics dashboard

**Strengths:**
- Autism-focused design
- Strong analytics
- Professional features

**Weaknesses:**
- High price point
- Limited symbol customization
- Smaller symbol library

**Opportunities for Differentiation:**
- Freemium model for accessibility
- Community-created symbol libraries
- Enhanced social features
- Better collaboration tools

---

#### CoughDrop
**Overview:** Cloud-based AAC platform, available on multiple platforms  
**Price:** $150/year subscription  
**Key Features:**
- Cloud sync across devices
- Board sharing community
- Remote support capabilities
- Analytics and reporting

**Strengths:**
- Cloud-based flexibility
- Community features
- Multi-platform support
- Subscription model allows for updates

**Weaknesses:**
- Recurring cost may be barrier
- Requires internet for full functionality
- More complex setup

**Opportunities for Differentiation:**
- Better offline functionality
- One-time purchase option
- Simpler initial setup
- More child-focused interface

---

### 5.2 Market Gaps Identified

1. **Affordability:** Most solutions cost $150-300+, making them inaccessible to many families
2. **Platform Restriction:** Many apps are iOS-only, excluding Android users
3. **Complexity:** Many apps have steep learning curves for both children and parents
4. **Limited Offline Functionality:** Cloud-dependent apps don't work without internet
5. **Community Sharing:** Limited options for sharing boards and symbols
6. **Progress Tracking:** Most apps lack comprehensive analytics for therapists

### 5.3 Differentiation Strategy

**Our app will differentiate by:**
1. **Affordable Pricing:** Freemium model with core features free
2. **Cross-Platform:** Web-based works on all tablets
3. **Intuitive Design:** Child-first, parent-friendly interface
4. **Robust Offline Mode:** Full functionality without internet
5. **Community Features:** Share boards and symbols
6. **Comprehensive Analytics:** Built-in progress tracking

---

## 6. Resources for Implementation and Optimization

### 6.1 Technical Stack

#### Frontend
- **Framework:** Next.js 16 (React-based)
  - Rationale: SEO-friendly, server-side rendering, excellent performance
- **Styling:** Tailwind CSS 4
  - Rationale: Utility-first CSS, easy accessibility customization, responsive design
- **Language:** TypeScript
  - Rationale: Type safety, better developer experience, reduced bugs

#### Backend
- **Framework:** Next.js API Routes / Server Actions
  - Rationale: Unified stack, reduced complexity, efficient data handling
- **Database:** PostgreSQL via Prisma ORM
  - Rationale: Relational data model, strong relationships, ACID compliance
- **Hosting:** Vercel (Next.js optimized)
  - Rationale: Seamless deployment, global CDN, excellent performance

#### Third-Party Services
- **Text-to-Speech:** Amazon Polly / Google Cloud TTS
  - Rationale: High-quality voices, multiple languages, scalable pricing
- **Image Storage:** AWS S3 or Cloudflare R2
  - Rationale: Cost-effective, high availability, global CDN
- **Analytics:** Plausible (privacy-focused)
  - Rationale: GDPR compliant, no cookies, user privacy focus

### 6.2 Symbol Resources

#### Open Symbol Libraries
1. **Mulberry Symbols**
   - Free, CC BY-SA licensed
   - 3,000+ symbols
   - Clear, simple designs

2. **ARASAAC Symbols**
   - Free for personal use
   - Extensive library
   - Spanish and English options

3. **Libre Symbols**
   - CC0 licensed (no attribution required)
   - Modern design
   - Regularly updated

#### Paid Symbol Libraries (Future Integration)
1. **PCS (Picture Communication Symbols)**
   - Industry standard
   - Extensive library (15,000+ symbols)
   - Licensing costs required

2. **Boardmaker Symbols**
   - Widely used in schools
   - Comprehensive collection
   - Licensing partnerships needed

### 6.3 Accessibility Resources

#### Guidelines and Standards
- **WCAG 2.1 Level AA** - Web accessibility standards
- **WAI-ARIA** - Accessible Rich Internet Applications
- **Section 508** - US federal accessibility requirements

#### Testing Tools
- **axe DevTools** - Accessibility testing browser extension
- **WAVE** - Web accessibility evaluation tool
- **Lighthouse** - Built-in Chrome accessibility audit

#### Design Considerations
- Color contrast ratios (minimum 4.5:1 for text)
- Touch target sizes (minimum 44x44 pixels)
- Keyboard navigation support
- Screen reader compatibility (VoiceOver, TalkBack)

### 6.4 Research and Design Resources

#### Autism and AAC Research
1. **American Speech-Language-Hearing Association (ASHA)**
   - Evidence-based practice guidelines
   - AAC position statements
   - Clinical resources

2. **International Society for Augmentative and Alternative Communication (ISAAC)**
   - Global AAC research
   - Best practices
   - Conference proceedings

3. **Journal of Autism and Developmental Disorders**
   - Peer-reviewed research
   - Evidence-based interventions
   - Outcome studies

#### User-Centered Design
- **User Testing:** Partner with autism organizations for beta testing
- **Parent Advisory Board:** Regular feedback from parents
- **Therapist Advisory Board:** Input from SLPs and special educators
- **Child Testing:** Usability testing with target age group

### 6.5 Development Best Practices

#### Code Quality
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **Husky** - Git hooks for pre-commit checks
- **Jest + React Testing Library** - Unit and integration tests
- **Playwright** - End-to-end testing

#### Performance Optimization
- **Image Optimization:** WebP format, lazy loading, responsive images
- **Code Splitting:** Route-based code splitting in Next.js
- **Caching:** Service worker for offline functionality
- **CDN:** Global content delivery for static assets
- **Bundle Analysis:** Regular analysis with webpack-bundle-analyzer

#### Security Measures
- **Input Validation:** Validate all user inputs
- **SQL Injection Prevention:** Parameterized queries via Prisma
- **XSS Prevention:** React's built-in escaping
- **CSRF Protection:** Next.js built-in CSRF tokens
- **Rate Limiting:** API endpoint protection
- **Secure Headers:** Helmet.js for security headers

### 6.6 Launch and Growth Strategy

#### Initial Launch (MVP - Months 1-3)
- Core AAC features (FR-1 to FR-4)
- Basic user profiles (FR-5)
- English language only
- 500 symbol library
- Web-based deployment
- Free tier with limited features

#### Growth Phase 1 (Months 4-6)
- Progress tracking (FR-8)
- Vocabulary management (FR-7)
- Offline mode (FR-9)
- Enhanced accessibility (FR-10, FR-11)
- Portuguese and Spanish language support
- Premium tier with unlimited features

#### Growth Phase 2 (Months 7-12)
- Community features (board sharing)
- Advanced analytics and reports
- Integration with therapy platforms
- Native mobile apps (React Native)
- Additional language support
- School and institution licensing

### 6.7 Success Metrics

#### User Engagement
- Daily Active Users (DAU)
- Session duration (target: 15+ minutes)
- Symbols used per session
- Message complexity over time

#### Accessibility Impact
- Parent satisfaction ratings
- Therapist adoption rates
- Communication improvement surveys
- Time to first independent message construction

#### Technical Performance
- App load time (target: <3 seconds)
- Crash rate (target: <0.1%)
- Symbol load time (target: <1 second)
- Uptime (target: 99.5%)

#### Business Metrics
- Free to premium conversion rate
- User retention (30-day, 90-day)
- Net Promoter Score (NPS)
- Customer acquisition cost (CAC)

---

## 7. Implementation Timeline

### Phase 1: Foundation (Weeks 1-4)
- Set up Next.js project structure
- Implement basic authentication system
- Create database schema with Prisma
- Set up CI/CD pipeline
- Implement symbol storage system

### Phase 2: Core Features (Weeks 5-12)
- Symbol-based communication (FR-1)
- Text-to-speech integration (FR-2)
- Message construction (FR-3)
- Communication board creation (FR-4)
- User profile system (FR-5)

### Phase 3: Admin & Analytics (Weeks 13-18)
- Parent/therapist dashboard (FR-6)
- Vocabulary management (FR-7)
- Progress tracking (FR-8)
- Offline mode implementation (FR-9)

### Phase 4: Accessibility & Polish (Weeks 19-24)
- High contrast mode (FR-10)
- Touch accessibility (FR-11)
- Accessibility testing and fixes
- Performance optimization
- Security audit

### Phase 5: Launch Preparation (Weeks 25-28)
- Beta testing with autism organizations
- Bug fixes and refinements
- Documentation creation
- Marketing materials
- Production deployment

---

## 8. Risk Mitigation

### 8.1 Technical Risks

| Risk | Impact | Mitigation Strategy |
|------|--------|-------------------|
| TTS service reliability issues | High | Implement fallback TTS engines; cache voices locally |
| Poor performance on low-end tablets | Medium | Optimize images; implement lazy loading; performance testing on various devices |
| Offline sync conflicts | Medium | Use conflict resolution strategies; clear sync status indicators |
| Symbol library copyright issues | High | Use only CC-licensed symbols; implement upload moderation |

### 8.2 User Adoption Risks

| Risk | Impact | Mitigation Strategy |
|------|--------|-------------------|
| Complex interface for children | High | Extensive usability testing; iterative design; parental feedback loops |
| Limited device access | Medium | Optimize for various screen sizes; responsive design |
| Resistance from therapists | Medium | Professional advisory board; evidence-based design; research citations |

### 8.3 Business Risks

| Risk | Impact | Mitigation Strategy |
|------|--------|-------------------|
| Competitor price war | Medium | Focus on value differentiation; freemium model; superior UX |
| Regulatory changes (medical device classification) | High | Consult with regulatory experts; classify as wellness app, not medical device |
| Data privacy concerns | High | GDPR compliance; transparent privacy policy; no third-party data sharing |

---

## 9. Compliance and Ethics

### 9.1 Privacy and Data Protection
- **GDPR Compliance:** Full adherence to EU data protection regulations
- **COPPA Compliance:** Child Online Privacy Protection Act compliance for users under 13
- **HIPAA Compliance:** For therapy integration features
- **Data Minimization:** Collect only necessary data
- **Right to Deletion:** Easy data export and deletion options

### 9.2 Ethical Considerations
- **Inclusive Design:** Design for diverse needs and abilities
- **Cultural Sensitivity:** Avoid stereotypes in symbols and content
- **Accessibility First:** Universal design principles applied throughout
- **Research-Based:** Features backed by AAC research and best practices
- **Transparent Communication:** Clear communication about limitations and capabilities

### 9.3 Content Moderation
- **Community Guidelines:** Clear rules for shared content
- **Moderation System:** Human review for user-uploaded symbols
- **Reporting Mechanism:** Easy way to report inappropriate content
- **Age-Appropriate Content:** All symbols and content appropriate for children

---

## 10. Future Enhancements

### 10.1 Short-term (6-12 months)
- AI-powered vocabulary suggestions
- Video modeling features
- Social story builder
- Integration with educational platforms
- Additional language support (French, German, Italian)

### 10.2 Long-term (12-24 months)
- Native mobile applications (iOS, Android)
- Voice recognition for text input
- Gesture-based communication
- Collaboration features (remote therapy sessions)
- School and institution management portal
- Integration with smart home devices
- Augmented reality symbol overlays

---

## 11. Conclusion

This PRD outlines a comprehensive AAC communication app designed to make communication accessible and affordable for children with autism. By focusing on intuitive design, robust functionality, and cross-platform availability, the app addresses significant gaps in the current market.

The development approach prioritizes:
- **User-Centered Design:** Built with input from children, parents, and therapists
- **Accessibility:** WCAG compliant, optimized for diverse needs
- **Affordability:** Freemium model removing financial barriers
- **Scalability:** Built to grow with users and technology
- **Evidence-Based:** Grounded in AAC research and best practices

Success will be measured not just by technical metrics, but by real-world impact on children's ability to communicate, connect, and express themselves.

---

## Appendix: References

1. Beukelman, D. R., & Mirenda, P. (2013). *Augmentative and alternative communication: Supporting children and adults with complex communication needs* (4th ed.). Paul H. Brookes Publishing Co.

2. Light, J., & McNaughton, D. (2014). Communicative competence for individuals who require augmentative and alternative communication: A new definition for a new era of communication? *Augmentative and Alternative Communication*, 30(1), 1-18.

3. American Speech-Language-Hearing Association. (2005). *Roles and responsibilities of speech-language pathologists with respect to augmentative and alternative communication: Technical report*.

4. World Health Organization. (2019). *Assistive technology for communication: Policy brief*.

5. Mirenda, P. (2003). Toward functional augmentative and alternative communication for students with autism: Manual signs, graphic symbols, and voice output communication aids. *Language, Speech, and Hearing Services in Schools*, 34(3), 203-216.

---

**Document End**
