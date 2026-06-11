# Design Document - Couple Messaging System

## Overview

Couple Messaging System adalah aplikasi web yang memungkinkan pengguna membuat, mempersonalisasi, dan mengirim pesan romantis kepada pasangan mereka melalui WhatsApp. Sistem ini dirancang dengan antarmuka yang sederhana dan intuitif, menyediakan template pesan siap pakai, serta fitur penyimpanan favorit untuk kemudahan penggunaan berulang.

## Architecture

Sistem menggunakan arsitektur frontend-only dengan penyimpanan lokal browser untuk data pengguna. Aplikasi akan dibangun sebagai Single Page Application (SPA) dengan struktur modular:

```
Frontend (React/Vue.js)
├── Message Editor Component
├── Template Gallery Component  
├── WhatsApp Integration
├── Favorites Manager
└── Local Storage Handler
```

## Components and Interfaces

### 1. Message Editor Component
- **Responsibility**: Menyediakan interface untuk membuat dan mengedit pesan
- **Interface**:
  - `createMessage(template?: string): Message`
  - `editMessage(messageId: string, content: string): void`
  - `previewMessage(): string`
  - `validateMessage(content: string): ValidationResult`

### 2. Template Gallery Component
- **Responsibility**: Menampilkan dan mengelola template pesan
- **Interface**:
  - `getTemplatesByCategory(category: string): Template[]`
  - `selectTemplate(templateId: string): Template`
  - `personalizeTemplate(template: Template, data: PersonalizationData): string`

### 3. WhatsApp Integration Module
- **Responsibility**: Menangani pengiriman pesan melalui WhatsApp Web API
- **Interface**:
  - `validatePhoneNumber(number: string): boolean`
  - `sendToWhatsApp(message: string, phoneNumber: string): void`
  - `generateWhatsAppURL(message: string, phoneNumber: string): string`

### 4. Favorites Manager
- **Responsibility**: Mengelola penyimpanan dan pengambilan pesan favorit
- **Interface**:
  - `saveFavorite(message: Message): void`
  - `getFavorites(): Message[]`
  - `removeFavorite(messageId: string): void`
  - `loadFavorite(messageId: string): Message`

### 5. Local Storage Handler
- **Responsibility**: Menangani penyimpanan data di browser
- **Interface**:
  - `store(key: string, data: any): void`
  - `retrieve(key: string): any`
  - `remove(key: string): void`
  - `clear(): void`

## Data Models

### Message Model
```typescript
interface Message {
  id: string;
  content: string;
  templateId?: string;
  createdAt: Date;
  isFavorite: boolean;
  personalizationData?: PersonalizationData;
}
```

### Template Model
```typescript
interface Template {
  id: string;
  title: string;
  content: string;
  category: string;
  placeholders: string[];
  previewImage?: string;
}
```

### PersonalizationData Model
```typescript
interface PersonalizationData {
  partnerName?: string;
  userNickname?: string;
  specialDate?: string;
  customFields?: Record<string, string>;
}
```

### ValidationResult Model
```typescript
interface ValidationResult {
  isValid: boolean;
  errors: string[];
  warnings: string[];
}
```

## Error Handling

### Input Validation Errors
- Pesan kosong atau hanya whitespace akan ditolak
- Nomor WhatsApp yang tidak valid akan memicu error message
- Template yang corrupt akan menampilkan fallback message

### Storage Errors
- Jika local storage penuh, sistem akan memberikan warning dan menawarkan untuk membersihkan data lama
- Jika local storage tidak tersedia, fitur favorit akan dinonaktifkan dengan graceful fallback

### Network Errors
- Jika WhatsApp Web tidak dapat diakses, sistem akan memberikan instruksi alternatif
- Timeout pada loading template akan menampilkan skeleton loader

## Testing Strategy

### Unit Testing
Menggunakan Jest dan React Testing Library untuk testing komponen individual:
- Test komponen Message Editor untuk validasi input
- Test Template Gallery untuk rendering dan filtering
- Test Favorites Manager untuk CRUD operations
- Test WhatsApp Integration untuk URL generation

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system-essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

Property 1: Auto-save consistency
*For any* message content entered by user, the system should automatically save the content to storage
**Validates: Requirements 1.2**

Property 2: Template loading consistency  
*For any* valid template selected by user, the template content should be loaded into the message editor
**Validates: Requirements 1.3**

Property 3: Preview generation consistency
*For any* completed message, the system should generate and display an accurate preview
**Validates: Requirements 1.4**

Property 4: WhatsApp URL generation consistency
*For any* message and valid phone number, clicking WhatsApp send should generate a properly formatted WhatsApp URL
**Validates: Requirements 2.1**

Property 5: Phone number validation consistency
*For any* input string, the phone number validation should correctly identify valid vs invalid formats
**Validates: Requirements 2.2**

Property 6: Message logging consistency
*For any* message sent through WhatsApp, the system should create a corresponding log entry
**Validates: Requirements 2.3**

Property 7: Category filtering consistency
*For any* template category selected, only templates belonging to that category should be displayed
**Validates: Requirements 3.2**

Property 8: Template placeholder preservation
*For any* template with placeholders, loading it into the editor should preserve all placeholder markers for personalization
**Validates: Requirements 3.3**

Property 9: Real-time preview updates
*For any* personalization data entered, the message preview should update immediately to reflect the changes
**Validates: Requirements 3.5**

Property 10: Favorite addition consistency
*For any* message marked as favorite, it should appear in the favorites list
**Validates: Requirements 4.1**

Property 11: Favorite retrieval consistency
*For any* saved favorite message, accessing the favorites list should display all saved messages
**Validates: Requirements 4.2**

Property 12: Favorite loading consistency
*For any* favorite message selected, its content should be loaded into the message editor
**Validates: Requirements 4.3**

Property 13: Favorite removal consistency
*For any* favorite message removed, it should no longer appear in the favorites list
**Validates: Requirements 4.4**

Property 14: Local storage persistence
*For any* favorite message when local storage is available, the message should be persisted in browser storage
**Validates: Requirements 4.5**

Property 15: UI feedback consistency
*For any* user interaction with UI elements, the system should provide appropriate visual feedback
**Validates: Requirements 5.3**

### Property-Based Testing  
Menggunakan fast-check untuk memverifikasi correctness properties:
- Minimum 100 iterations per property test
- Setiap property test akan di-tag dengan format: **Feature: couple-messaging, Property {number}: {property_text}**