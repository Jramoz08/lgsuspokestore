import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AppNavbar } from './AppNavbar';
import { describe, expect, it } from 'vitest';

describe('AppNavbar', () => {
  it('renderiza el logo del sitio', () => {
    render(
      <MemoryRouter>
        <AppNavbar />
      </MemoryRouter>
    )

    expect(screen.getByAltText(/pokestorelg/i)).toBeInTheDocument()
  })
})