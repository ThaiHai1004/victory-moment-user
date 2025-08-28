'use client';

import AuthRightPanel from '@/features/auth/components/AuthRightPanel';
import { Box, styled } from '@mui/material';
import AuthLeftPanel from '../../features/auth/components/AuthLeftPanel';
import CreateNewUserRightPanel from './CreateNewUserRightPanel';


export default function CreateNewUser() {
  const WrapperLogin = styled(Box)(({ theme }) => {
    return {
      display: 'flex',
      height: '100vh',
      backgroundColor: '#141718',
      [theme.breakpoints.down('sm')]: {
        backgroundColor: '#ffffff',
      },
    };
  });

  return (
    // Resolve Hydration failed because the initial UI does not match what was rendered on the server
    <div>
      <WrapperLogin>
        <AuthLeftPanel />
        <CreateNewUserRightPanel />
        {/* <AuthRightPanel /> */}
        {/* <VerificationCode /> */}
      </WrapperLogin>
    </div>
  );
}
