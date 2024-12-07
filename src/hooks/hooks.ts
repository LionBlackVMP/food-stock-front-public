import {useDispatch} from 'react-redux';
import type {AppDispatch} from '@/redux/store';

// Типизированный хук для dispatch
export const useAppDispatch = () => useDispatch<AppDispatch>();
