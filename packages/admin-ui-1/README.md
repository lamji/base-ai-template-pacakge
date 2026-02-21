# Admin UI 1

![Dashboard Screenshot](./screenshot.png)

Premium Glassmorphism Admin UI Kit.

## 🚀 Features
- **Glassmorphism Design**: High density, 10px blur, consistent rounded corners.
- **Dumb Components**: Fully prop-driven architecture, zero business logic.
- **Ready-to-use Layouts**: Includes `AdminLayout`, `Sidebar`, `Header`, and `DashboardView`.

## 📦 Installation

```bash
npm install admin-ui-1
```

## 🛠️ Usage

```tsx
import { AdminLayout, adminConfig } from 'admin-ui-1';

export default function MyDashboard() {
  return (
    <AdminLayout 
      identity={adminConfig.identity} 
      navigation={adminConfig.navigation} 
      user={adminConfig.mockUser}
    >
      {/* Your page content */}
    </AdminLayout>
  );
}
```

## 📝 Components
- `AdminLayout`: Root shell wrapper.
- `Sidebar` & `Header`: Navigation components.
- `DashboardView`: Sample dashboard presentation. Supports `isDefaultTable` mode and `topWidgets`.
- `StatCard`: KPI statistics component.
- `TanStackTable`: Reusable data grid component.
- `RowActions`: Reusable "More" menu for table interactivity.
