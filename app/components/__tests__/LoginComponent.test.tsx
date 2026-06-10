import { describe, it, expect, vi, beforeEach } from "vitest";
import { screen, render } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import LoginComponent from "../LoginComponent";
import useLogin from "~/hooks/useLogin";

vi.mock('~/hooks/useLogin', () => ({
    default: vi.fn()
}))

const loginMock = vi.fn();


beforeEach(() => {
    loginMock.mockClear();

    vi.mocked(useLogin).mockReturnValue({
        onSubmit: loginMock,
    });
})


describe('when users type into inputs', () => {
    it('allows user to type email and password', async () => {
        render(<LoginComponent />)

        const email = screen.getByLabelText(/メールアドレス/i)
        const password = screen.getByLabelText(/パスワード/i)

        await userEvent.type(email, "abcd1234.gmail.com")
        await userEvent.type(password, "password123")

        expect(email).toHaveValue("abcd1234.gmail.com")
        expect(password).toHaveValue("password123")
    })
})

describe("when users type invalid data into inputs", () => {
    it('shows validation error for email format', async () => {
        render(<LoginComponent />)

        const email = screen.getByLabelText(/メールアドレス/i)
        await userEvent.type(email, 'abcd1234')

        const button = screen.getByRole('button', {name: "ログイン"})

        await userEvent.click(button)

        expect(await screen.findByLabelText(/email-error/i)).toBeInTheDocument()
        expect(await screen.findByText("メール形式が正しくありません")).toBeInTheDocument();
    })

    it('shows validation error for password format', async () => {
        render(<LoginComponent />)

        const password = screen.getByLabelText(/パスワード/i)
        await userEvent.type(password, '1234')

        const button = screen.getByRole('button', {name: "ログイン"})

        await userEvent.click(button)

        expect(await screen.findByLabelText(/password-error/i)).toBeInTheDocument()
        expect(await screen.findByText("8文字以上必要です")).toBeInTheDocument()
    })
})

describe('when users submit form', () => {
    it('calls login function on submit with valid data', async () => {
        render(<LoginComponent />)

        const email = screen.getByLabelText(/メールアドレス/i)
        const password = screen.getByLabelText(/パスワード/i)

        await userEvent.type(email, "abcd1234@gmail.com")
        await userEvent.type(password, "password123")
        
        const button = screen.getByRole('button', {name: "ログイン"})

        await userEvent.click(button)

        expect(loginMock).toHaveBeenCalledTimes(1)
        expect(loginMock.mock.calls[0][0]).toEqual({
            email: "abcd1234@gmail.com",
            password: "password123"
        })
        
    })

    it('does not call login function on submit with invalid email', async () => {
        render(<LoginComponent />)

        const email = screen.getByLabelText(/メールアドレス/i)
        const password = screen.getByLabelText(/パスワード/i)

        await userEvent.type(email, "abcd1234")
        await userEvent.type(password, "password123")
        
        const button = screen.getByRole('button', {name: "ログイン"})

        await userEvent.click(button)

        expect(loginMock).not.toHaveBeenCalled()
    })

    it('does not call login function on submit with invalid password', async () => {
        render(<LoginComponent />)

        const email = screen.getByLabelText(/メールアドレス/i)
        const password = screen.getByLabelText(/パスワード/i)

        await userEvent.type(email, "abcd1234@gmail.com")
        await userEvent.type(password, "pass")
        
        const button = screen.getByRole('button', {name: "ログイン"})

        await userEvent.click(button)

        expect(loginMock).not.toHaveBeenCalled()
    })

})

describe('when user click a link to registration', () => {
    it('works link properly', () => {
        render(<LoginComponent />)

        expect(screen.getByLabelText("register-link")).toHaveAttribute('href', '/register')
    })
})