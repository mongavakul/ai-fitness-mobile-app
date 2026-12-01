/**
 * @format
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import App from '../App';
import { useAuthStore } from '../src/store/authStore';

describe('App render smoke tests', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  test('renders onboarding correctly', async () => {
    let renderer: ReactTestRenderer.ReactTestRenderer | undefined;
    await ReactTestRenderer.act(() => {
      useAuthStore.setState({ hasCompletedOnboarding: false });
      renderer = ReactTestRenderer.create(<App />);
    });
    await ReactTestRenderer.act(() => {
      jest.runOnlyPendingTimers();
      renderer?.unmount();
    });
  });

  test('renders authenticated home dashboard without render loops', async () => {
    let renderer: ReactTestRenderer.ReactTestRenderer | undefined;
    await ReactTestRenderer.act(() => {
      useAuthStore.setState({ hasCompletedOnboarding: true });
      renderer = ReactTestRenderer.create(<App />);
    });
    await ReactTestRenderer.act(() => {
      jest.runOnlyPendingTimers();
      renderer?.unmount();
    });
  });
});
