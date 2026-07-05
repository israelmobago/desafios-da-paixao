// @vitest-environment jsdom
import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import '@testing-library/jest-dom'
import { VideoPlayer } from './video-player'

// Deriva do bloco 4 da US-013: o facade não pode montar o iframe até o clique
// (Core Web Vitals) e, ao clicar, deve montar o embed correto.
describe('VideoPlayer (facade lazy)', () => {
  it('sem clique, não monta o iframe do vídeo (só a capa)', () => {
    const { container } = render(
      <VideoPlayer provider="youtube" videoId="abc123XYZ_-" titulo="Aula de teste" />,
    )
    expect(container.querySelector('iframe')).toBeNull()
    expect(screen.getByText('Aula de teste')).toBeInTheDocument()
  })

  it('expõe um controle de play acessível antes do clique', () => {
    render(<VideoPlayer provider="youtube" videoId="abc123XYZ_-" titulo="Aula de teste" />)
    expect(screen.getByRole('button', { name: /assistir|play/i })).toBeInTheDocument()
  })

  it('ao clicar no play, monta o iframe com a URL de embed do provider', () => {
    const { container } = render(
      <VideoPlayer provider="youtube" videoId="abc123XYZ_-" titulo="Aula de teste" />,
    )
    fireEvent.click(screen.getByRole('button', { name: /assistir|play/i }))
    const iframe = container.querySelector('iframe')
    expect(iframe).not.toBeNull()
    expect(iframe).toHaveAttribute('src', 'https://www.youtube-nocookie.com/embed/abc123XYZ_-?rel=0')
    expect(iframe).toHaveAttribute('title', 'Aula de teste')
  })
})
