import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { AppProvider } from '../context/AppContext';
import { AppDashboard } from '../App';

describe('ClarifyAI Full Integration & Dashboard Flow', () => {
  const renderApp = () =>
    render(
      <AppProvider>
        <AppDashboard />
      </AppProvider>
    );

  it('renders brand header, skip link, and initial empty workspace state', () => {
    renderApp();

    expect(screen.getByText(/ClarifyAI/i)).toBeInTheDocument();
    expect(screen.getByText(/Skip to main content/i)).toBeInTheDocument();
    expect(screen.getByText(/Ready to Optimize Microcopy/i)).toBeInTheDocument();
  });

  it('allows user to load preset sample copy into editor', () => {
    renderApp();

    const textarea = screen.getByPlaceholderText(/Paste or write UI text/i) as HTMLTextAreaElement;
    expect(textarea.value).toContain('Authentication attempt failed');

    // Click on preset button
    const presetBtn = screen.getByText('Onboarding Friction');
    fireEvent.click(presetBtn);

    expect(textarea.value).toContain('In order to utilize the platform capabilities');
  });

  it('executes AI optimization workflow and displays suggestions & diff', async () => {
    renderApp();

    const optimizeBtn = screen.getByRole('button', { name: 'Run AI Microcopy Optimization' });
    fireEvent.click(optimizeBtn);

    // Should show loading state
    expect(screen.getByText(/Analyzing Cognitive Load/i)).toBeInTheDocument();

    // Wait for AI results to finish rendering
    await waitFor(
      () => {
        expect(screen.getByText(/Optimization Workspace/i)).toBeInTheDocument();
        expect(screen.getByText(/Select AI Rewrite Candidate/i)).toBeInTheDocument();
      },
      { timeout: 3000 }
    );

    // Verify metrics and suggestions exist
    expect(screen.getByText(/Flesch Grade/i)).toBeInTheDocument();
    expect(screen.getByText(/Plain English/i)).toBeInTheDocument();
  });

  it('switches between Suggestions, Component Canvas, and WCAG Audit tabs', async () => {
    renderApp();

    // Trigger optimization first
    const optimizeBtn = screen.getByRole('button', { name: 'Run AI Microcopy Optimization' });
    fireEvent.click(optimizeBtn);

    await waitFor(
      () => {
        expect(screen.getByText(/Select AI Rewrite Candidate/i)).toBeInTheDocument();
      },
      { timeout: 3000 }
    );

    // Click Component Canvas tab
    const canvasTab = screen.getByRole('tab', { name: /Component Canvas/i });
    fireEvent.click(canvasTab);
    expect(screen.getByText(/Interactive UI Canvas Preview/i)).toBeInTheDocument();

    // Click WCAG Audit tab
    const auditTab = screen.getByRole('tab', { name: /WCAG Audit/i });
    fireEvent.click(auditTab);
    expect(screen.getByText(/WCAG 2.1 AA Accessibility Heuristic Audit/i)).toBeInTheDocument();
  });
});
