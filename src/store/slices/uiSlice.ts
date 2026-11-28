import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { ModalContext, ModalType, ToastState } from "../../types";

interface NewsletterState {
  subscribed: boolean;
  email: string;
  subscriberCount: number;
}

interface UiState {
  activeModal: ModalType;
  modalContext: ModalContext | null;
  isMobileMenuOpen: boolean;
  activeSection: string;
  newsletter: NewsletterState;
  toast: ToastState | null;
}

const initialState: UiState = {
  activeModal: null,
  modalContext: null,
  isMobileMenuOpen: false,
  activeSection: "market",
  newsletter: {
    subscribed: false,
    email: "",
    subscriberCount: 323000,
  },
  toast: null,
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    openModal(
      state,
      action: PayloadAction<{
        modal: Exclude<ModalType, null>;
        context?: ModalContext;
      }>
    ) {
      state.activeModal = action.payload.modal;
      state.modalContext = action.payload.context ?? null;
      state.isMobileMenuOpen = false;
    },
    closeModal(state) {
      state.activeModal = null;
      state.modalContext = null;
    },
    toggleMobileMenu(state) {
      state.isMobileMenuOpen = !state.isMobileMenuOpen;
    },
    closeMobileMenu(state) {
      state.isMobileMenuOpen = false;
    },
    setActiveSection(state, action: PayloadAction<string>) {
      state.activeSection = action.payload;
    },
    subscribeNewsletter(state, action: PayloadAction<string>) {
      if (!state.newsletter.subscribed) {
        state.newsletter.subscriberCount += 1;
      }
      state.newsletter.subscribed = true;
      state.newsletter.email = action.payload;
    },
    showToast(
      state,
      action: PayloadAction<{
        message: string;
        variant?: ToastState["variant"];
      }>
    ) {
      state.toast = {
        id: Date.now(),
        message: action.payload.message,
        variant: action.payload.variant ?? "success",
      };
    },
    hideToast(state) {
      state.toast = null;
    },
  },
});

export const {
  openModal,
  closeModal,
  toggleMobileMenu,
  closeMobileMenu,
  setActiveSection,
  subscribeNewsletter,
  showToast,
  hideToast,
} = uiSlice.actions;
export default uiSlice.reducer;
