import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'

import ExerciseCard from '../frontend-react/src/components/ExerciseCard'

const exercise = {
  id: 1,
  name: 'Barbell Bench Press',
  category: 'Chest',
  targetMuscles: 'Chest, front shoulders, triceps',
  difficulty: 'Intermediate',
  image: '/media/benchPress.jpg'
}

function renderCard(props = {}) {
  return render(
    <MemoryRouter>
      <ExerciseCard
        exercise={exercise}
        isFavourite={false}
        onToggleFavourite={props.onToggleFavourite || vi.fn()}
        onDelete={props.onDelete || vi.fn()}
      />
    </MemoryRouter>
  )
}

describe('ExerciseCard', () => {
  it('renders exercise name and category', () => {
    renderCard()

    expect(screen.getByText('Barbell Bench Press')).toBeInTheDocument()
    expect(screen.getByText('Chest')).toBeInTheDocument()
  })

  it('renders a View Details link', () => {
    renderCard()

    expect(screen.getByText('View Details')).toBeInTheDocument()
  })

  it('calls onToggleFavourite when the favourite button is clicked', () => {
    const onToggleFavourite = vi.fn()
    renderCard({ onToggleFavourite })

    const button = screen.getByLabelText(/Add Barbell Bench Press to favourites/)
    expect(button).toBeInTheDocument()

    fireEvent.click(button)
    expect(onToggleFavourite).toHaveBeenCalledTimes(1)
  })

  it('calls onDelete when the delete button is clicked', () => {
    const onDelete = vi.fn()
    renderCard({ onDelete })

    const button = screen.getByLabelText(/Delete Barbell Bench Press/)
    expect(button).toBeInTheDocument()

    fireEvent.click(button)
    expect(onDelete).toHaveBeenCalledTimes(1)
  })
})
