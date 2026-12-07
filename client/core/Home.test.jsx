import React from 'react'
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Home from './Home.jsx'

describe('LibraryHub Home Page', () => {
  it('displays the LibraryHub welcome heading', () => {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>
    )

    expect(
      screen.getByText(/Welcome to LibraryHub/i)
    ).toBeTruthy()
  })
})