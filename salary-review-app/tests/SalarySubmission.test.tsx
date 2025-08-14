import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import SalaryForm from '../src/components/SalaryForm';
import axios from '../src/lib/axios';
import toastr from '../src/app/utils/toastr';

vi.mock('../src/lib/axios');
vi.mock('../src/app/utils/toastr', () => ({
  default: {
    success: vi.fn(),
    error: vi.fn(),
  },
}));

describe('SalaryForm', () => {
  it('submits the form with the correct data', async () => {
    const post = vi.spyOn(axios, 'post').mockResolvedValue({ status: 201 });
    render(<SalaryForm />);

    fireEvent.change(screen.getByLabelText('Name'), { target: { value: 'John Doe' } });
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'john.doe@example.com' } });
    fireEvent.change(screen.getByLabelText('Salary (Local Currency)'), { target: { value: '50000' } });
    fireEvent.change(screen.getByLabelText('Currency'), { target: { value: 'USD' } });

    fireEvent.click(screen.getByText('Submit'));

    await vi.waitFor(() => {
      expect(post).toHaveBeenCalledWith('/salaries', {
        name: 'John Doe',
        email: 'john.doe@example.com',
        salary_local: '50000',
        salary_euros: '',
        currency: 'USD',
      });
    });
  });

  it('handles server errors', async () => {
    const post = vi.spyOn(axios, 'post').mockRejectedValue({ response: { status: 500 } });
    render(<SalaryForm />);

    fireEvent.click(screen.getByText('Submit'));

    await vi.waitFor(() => {
      expect(post).toHaveBeenCalled();
      expect(toastr.error).toHaveBeenCalledWith('An unexpected error occurred.');
    });
  });
});