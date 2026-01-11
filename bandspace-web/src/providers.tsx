// 'use client';

// import React from 'react';
// import { AuthProvider } from '@/context/AuthContext';
// import { BandProvider } from '@/context/BandContext';
// import { User } from '@/types/user';

// export function Providers({
//   children,
//   initialUser,
//   initialBandId
// }: {
//   children: React.ReactNode;
//   initialUser: User | null;
//   initialBandId?: string;
// }) {
//   return (
//     <AuthProvider initialUser={initialUser}>
//       <BandProvider initialBandId={initialBandId}>
//         {children}
//       </BandProvider>
//     </AuthProvider>
//   );
// }
