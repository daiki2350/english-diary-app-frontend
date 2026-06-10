import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, waitFor } from "@testing-library/react";
import useLogin from "../useLogin";
import { checkLogin, login } from "~/api/login";

const navigateMock = vi.fn();

vi.mock('react-router', () => ({
    useNavigate: () => navigateMock
}))

vi.mock('~/api/login', () => ({
    checkLogin: vi.fn(),
    login: vi.fn()
}))

beforeEach(() => {
    vi.clearAllMocks();
});


describe('when server check whether it has a cookie or not', () => {
    it('has a cookie', async () => {
        vi.mocked(checkLogin).mockResolvedValue(true)

        renderHook(() => useLogin())

        await waitFor(() => {
            expect(navigateMock).toHaveBeenCalledWith('/');
        });
    })

    it('does not have a cookie', async () => {
        vi.mocked(checkLogin).mockResolvedValue(false)

        renderHook(() => useLogin())

        await waitFor(() => {
            expect(navigateMock).toHaveBeenCalledWith('/login')
        })
    })

    it('fails to check it', async () => {
        vi.mocked(checkLogin).mockRejectedValue(new Error('Failed'))

        renderHook(() => useLogin())

        await waitFor(() => {
            expect(navigateMock).toHaveBeenCalledWith('/login')
        })
    })
})

describe('when users call login function', () => {
    it('submits proper data and login succeeds', async () => {
        vi.mocked(login).mockResolvedValue(undefined);

        const { result } = renderHook(() => useLogin());

        await result.current.onSubmit({
            email: "test@test.com",
            password: "password123",
        });

        expect(login).toHaveBeenCalledWith({
            email: "test@test.com",
            password: "password123",
        });
        expect(navigateMock).toHaveBeenCalledWith("/");
    })

    it('fails to login', async () => {
        vi.mocked(login).mockRejectedValue(new Error('Failed to login'))

        renderHook(() => useLogin())

        await waitFor(() => {
            expect(navigateMock).toHaveBeenCalledWith('/login')
        })
    })
})