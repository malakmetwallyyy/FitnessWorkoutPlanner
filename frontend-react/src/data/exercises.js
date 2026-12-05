
const exercises = [
  {
    id: 1,
    name: 'Barbell Bench Press',
    category: 'Chest',
    targetMuscles: 'Chest, front shoulders, triceps',
    equipment: 'Barbell, flat bench',
    difficulty: 'Intermediate',
    duration: 10,
    image: '/media/benchPress.jpg',
    description: 'A strength exercise that mainly targets the chest.',
    instructions: [
      'Lie back on a flat bench with your eyes under the bar.',
      'Grip the bar slightly wider than shoulder-width.',
      'Unrack the bar and lower it slowly to your mid-chest.',
      'Press the bar back up to the starting position.'
    ],
    safetyTips: [
      'Keep your feet firmly planted on the floor.',
      'Do not bounce the bar off your chest.',
      'Use a spotter when lifting heavy.'
    ]
  },
  {
    id: 2,
    name: 'Pull-Ups',
    category: 'Back',
    targetMuscles: 'Lats, biceps, upper back',
    equipment: 'Pull-up bar',
    difficulty: 'Intermediate',
    duration: 10,
    image: '/media/pullUps.jpg',
    description: 'A bodyweight exercise that strengthens the back and arms.',
    instructions: [
      'Hang from the bar with an overhand grip.',
      'Pull your shoulder blades down and back.',
      'Pull yourself up until your chin clears the bar.',
      'Lower yourself under control.'
    ],
    safetyTips: [
      'Avoid swinging or kicking your legs.',
      'Do not shrug your shoulders.',
      'Use a resistance band if needed.'
    ]
  },
  {
    id: 3,
    name: 'Barbell Squats',
    category: 'Legs',
    targetMuscles: 'Quads, glutes, hamstrings',
    equipment: 'Barbell, squat rack',
    difficulty: 'Intermediate',
    duration: 10,
    image: '/media/barbellSquat.jpg',
    description: 'A lower-body exercise that builds leg strength.',
    instructions: [
      'Set the bar on your upper back.',
      'Place your feet shoulder-width apart.',
      'Bend your knees and lower your hips.',
      'Push through your feet to stand back up.'
    ],
    safetyTips: [
      'Keep your knees tracking over your toes.',
      'Keep your back neutral.',
      'Set the safety bars at the right height.'
    ]
  },
  {
    id: 4,
    name: 'Overhead Press',
    category: 'Shoulders',
    targetMuscles: 'Shoulders, triceps, upper chest',
    equipment: 'Barbell or dumbbells',
    difficulty: 'Intermediate',
    duration: 10,
    image: '/media/overheadPress.jpg',
    description: 'A shoulder exercise that involves pressing weight overhead.',
    instructions: [
      'Hold the weight at shoulder height.',
      'Brace your core.',
      'Press the weight overhead.',
      'Lower it back to your shoulders.'
    ],
    safetyTips: [
      'Do not lean back excessively.',
      'Keep your wrists straight.',
      'Start with a light weight.'
    ]
  },
  {
    id: 5,
    name: 'Deadlift',
    category: 'Back',
    targetMuscles: 'Lower back, glutes, hamstrings',
    equipment: 'Barbell',
    difficulty: 'Advanced',
    duration: 10,
    image: '/media/deadlift.jpg',
    description: 'A compound exercise that trains several muscle groups.',
    instructions: [
      'Stand with the bar over the middle of your feet.',
      'Bend at your hips and grip the bar.',
      'Brace your core and stand up.',
      'Lower the bar while keeping it close to your legs.'
    ],
    safetyTips: [
      'Do not round your lower back.',
      'Keep the bar close to your body.',
      'Learn the movement with light weight first.'
    ]
  },
  {
    id: 6,
    name: 'Dumbbell Lateral Raise',
    category: 'Shoulders',
    targetMuscles: 'Side shoulders',
    equipment: 'Dumbbells',
    difficulty: 'Beginner',
    duration: 10,
    image: '/media/lateralRaise.jpg',
    description: 'An isolation exercise that targets the side shoulders.',
    instructions: [
      'Stand holding a dumbbell in each hand.',
      'Raise your arms out to the sides.',
      'Stop when your arms reach shoulder height.',
      'Lower the weights slowly.'
    ],
    safetyTips: [
      'Use light weights.',
      'Avoid swinging your body.',
      'Keep your shoulders relaxed.'
    ]
  }
]

export default exercises
