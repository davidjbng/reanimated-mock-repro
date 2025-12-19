import { LayoutAnimationConfig } from 'react-native-reanimated';

jest.mock('react-native-reanimated', () => require('react-native-reanimated/mock'));

describe('LayoutAnimationConfig', () => {
  it('should be defined', () => {
    expect(LayoutAnimationConfig).toBeDefined();
  })
})
