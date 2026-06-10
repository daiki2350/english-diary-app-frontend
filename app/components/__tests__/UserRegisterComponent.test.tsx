import { describe, it, expect, vi, beforeEach } from "vitest";
import { screen, render } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import UserRegisterComponent from "../UserRegisterComponent";
import useUserRegister from "~/hooks/useUserRegister";

vi.mock('~/hooks/useUserRegister', () => ({
    default: vi.fn()
}))

const mockUserRegister = vi.fn()

beforeEach(() => {
    mockUserRegister.mockClear()
    vi.mocked(useUserRegister).mockReturnValue({
        onRegister: mockUserRegister
    })
})

describe('when users type into form', () => {
    it('allows users to type valid username, email and password', async () => {
        render(<UserRegisterComponent />)

        const username = screen.getByPlaceholderText('username')
        const email = screen.getByLabelText(/メールアドレス/)
        const password = screen.getByLabelText(/パスワード/)

        await userEvent.type(username, 'test')
        await userEvent.type(email, 'abcd1234@gmail.com')
        await userEvent.type(password, 'password123')

        expect(username).toHaveValue('test')
        expect(email).toHaveValue('abcd1234@gmail.com')
        expect(password).toHaveValue('password123')
    })
})

describe('when users invalid data into inputs', () => {
    it('shows validation error for username', async () => {
        render(<UserRegisterComponent />)
        //if username's input is empty, it has to show an error
        const button = screen.getByRole('button', {name: '登録'})

        await userEvent.click(button)

        expect(screen.getByText('ユーザー名は必須です')).toBeInTheDocument()
    })

    it('shows validation error for email', async () => {
        render(<UserRegisterComponent />)

        //if the format that user type into the input isn't the format of email, it has to show an error

        const email = screen.getByLabelText(/メールアドレス/)
        const button = screen.getByRole('button', {name: '登録'})

        await userEvent.type(email, 'abcd1234')
        await userEvent.click(button)

        expect(screen.getByText('メール形式が正しくありません')).toBeInTheDocument()
        
    })

    it('shows validation error for password', async () => {
        render(<UserRegisterComponent />)

        const password = screen.getByLabelText(/パスワード/)
        const button = screen.getByRole('button', {name: '登録'})

        await userEvent.type(password, 'pass12')
        await userEvent.click(button)

        expect(screen.getByText('8文字以上必要です')).toBeInTheDocument()
    })
})

describe('when users submit form', () => {
    it('calls submit function with valid data', async () => {
        render(<UserRegisterComponent />)

        const username = screen.getByPlaceholderText('username')
        const email = screen.getByLabelText(/メールアドレス/)
        const password = screen.getByLabelText(/パスワード/)

        await userEvent.type(username, 'test')
        await userEvent.type(email, 'abcd1234@gmail.com')
        await userEvent.type(password, 'password123')

        const button = screen.getByRole('button', {name: '登録'})
        await userEvent.click(button)

        expect(mockUserRegister).toHaveBeenCalledTimes(1)
        expect(mockUserRegister.mock.calls[0][0]).toEqual({
            username: 'test',
            email: 'abcd1234@gmail.com',
            password: 'password123'
        })
    })

    it('does not call submit function with invalid data', async () => {
        render(<UserRegisterComponent />)

        const username = screen.getByPlaceholderText('username')
        const email = screen.getByLabelText(/メールアドレス/)
        const password = screen.getByLabelText(/パスワード/)

        await userEvent.type(username, 'test')
        await userEvent.type(email, 'abcd1234')
        await userEvent.type(password, 'password123')

        const button = screen.getByRole('button', {name: '登録'})
        await userEvent.click(button)

        expect(mockUserRegister).not.toHaveBeenCalled()
    })
})