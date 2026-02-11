import { useMutation, useQuery } from '@tanstack/react-query'
import apiClient from '../shared/apiClient'
import type { CartItem, ShippingAddress } from '../types/Cart'
import { type Order } from '../types/Order'

export const useOrderDetailsQuery = (id: string) =>
  useQuery({
    queryKey: ['orders', id],
    queryFn: async () => (await apiClient.get<Order>(`api/orders/${id}`)).data,
  })

export const usePaypalClientIdQuery = () =>
  useQuery({
    queryKey: ['paypal-clientId'],
    queryFn: async () =>
      (await apiClient.get<{ clientId: string }>(`/api/keys/paypal`)).data,
  })

export const useStripePublishableKeyQuery = () =>
  useQuery({
    queryKey: ['stripe-publishable-key'],
    enabled: false,
    queryFn: async () =>
      (await apiClient.get<{ key: string }>(`/api/keys/stripe`)).data,
  })

export const useCreateStripePaymentIntentMutation = () =>
  useMutation({
    mutationFn: async (orderId: string) =>
      (
        await apiClient.post<{ clientSecret: string }>(
          `/api/orders/${orderId}/stripe-payment-intent`,
        )
      ).data,
  })

export const useGoogleApiKeyQuery = () =>
  useQuery({
    queryKey: ['google-api-key'],
    queryFn: async () =>
      (await apiClient.get<{ key: string }>(`/api/keys/google`)).data,
  })

export const usePayOrderMutation = () =>
  useMutation({
    mutationFn: async (details: { orderId: string }) =>
      (
        await apiClient.put<{ message: string; order: Order }>(
          `api/orders/${details.orderId}/pay`,
          details,
        )
      ).data,
  })

export const useCreateOrderMutation = () =>
  useMutation({
    mutationFn: async (order: {
      orderItems: CartItem[]
      shippingAddress: ShippingAddress
      paymentMethod: string
      itemsPrice: number
      shippingPrice: number
      taxPrice: number
      totalPrice: number
    }) =>
      (
        await apiClient.post<{ message: string; order: Order }>(
          `api/orders`,
          order,
        )
      ).data,
  })

export const useOrderHistoryQuery = () =>
  useQuery({
    queryKey: ['order-history'],
    queryFn: async () =>
      (await apiClient.get<Order[]>(`/api/orders/mine`)).data,
  })

export const useOrderSummaryQuery = () =>
  useQuery({
    queryKey: ['orders-summary'],
    queryFn: async () =>
      (
        await apiClient.get<{
          users: [{ numUsers: number }]
          orders: [{ numOrders: number; totalSales: number }]
          dailyOrders: []
          productCategories: []
        }>(`api/orders/summary`)
      ).data,
  })

export const useDeliverOrderMutation = () =>
  useMutation({
    mutationFn: async (orderId: string) =>
      (
        await apiClient.put<{ message: string; order: Order }>(
          `api/orders/${orderId}/deliver`,
        )
      ).data,
  })

export const useDeleteOrderMutation = () =>
  useMutation({
    mutationFn: async (orderId: string) =>
      (await apiClient.delete<{ message: string }>(`api/orders/${orderId}`))
        .data,
  })

export const useOrdersQuery = () =>
  useQuery({
    queryKey: ['orders'],
    queryFn: async () => (await apiClient.get<[Order]>(`api/orders`)).data,
  })
