import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, waitFor, act } from "@testing-library/react";
import useUserRegister from "../useUserRegister";
import userRegister from "~/api/userRegister";

const navigateMock = vi.fn();

vi.mock('react-router', () => ({
    useNavigate: () => navigateMock
}))

vi.mock('~/api/userRegister', () => ({
    default: vi.fn()
}))

describe('when submits data', () => {
    it('calls userRegister and navigates with email on success', async () => {
        vi.mocked(userRegister).mockResolvedValue(undefined)

        const { result } = renderHook(() => useUserRegister())


        await result.current.onRegister({
            username: "daiki",
            email: "test@test.com",
            password: "password123",
        })

        expect(userRegister).toHaveBeenCalledWith({
            username: "daiki",
            email: "test@test.com",
            password: "password123",
        })

        expect(navigateMock).toHaveBeenCalledWith('/resend-email', { state: { email: 'test@test.com' }})
    })

    it('does not call navigate when register failed', async () => {
        vi.mocked(userRegister).mockRejectedValue(new Error('failed to register'))

        const { result } = renderHook(() => useUserRegister())

        await result.current.onRegister({
            username: "daiki",
            email: "test@test.com",
            password: "password123",
        })

        expect(userRegister).toHaveBeenCalledWith({
            username: "daiki",
            email: "test@test.com",
            password: "password123",
        })

        expect(navigateMock).toHaveBeenCalledWith('/register')
    })
})