<template>
  <div class="ContactForm">
    <form @submit.prevent="sendMessage">
      <input
        type="text"
        v-model="name"
        :class="[nameStatus]"
        placeholder="Name"
        :disabled="isSubmitting"
      />
      <p class="warning" v-if="nameStatus == 'isFalse'">
        Sorry, this field is required
      </p>
      <input
        type="email"
        v-model="email"
        :class="[emailStatus]"
        placeholder="E-Mail"
        :disabled="isSubmitting"
      />
      <p class="warning" v-if="emailStatus == 'isFalse'">
        Sorry, invalid format here
      </p>
      <textarea
        v-model="message"
        :class="[messageStatus]"
        placeholder="Message"
        :disabled="isSubmitting"
      />
      <p class="warning" v-if="messageStatus == 'isFalse'">
        Sorry, this field is required
      </p>
      <button type="submit" :disabled="isSubmitting">
        {{ isSubmitting ? "Sending..." : "Send message" }}
      </button>
      <p class="feedback success" v-if="submitStatus === 'success'">
        Thanks! Your message has been sent.
      </p>
      <p class="feedback error" v-if="submitStatus === 'error'">
        Something went wrong. Please try again.
      </p>
    </form>
  </div>
</template>

<script>
import emailjs from "@emailjs/browser";

export default {
  name: "ContactForm",
  data() {
    return {
      name: "",
      email: "",
      message: "",
      nameStatus: "",
      emailStatus: "",
      messageStatus: "",
      isSubmitting: false,
      submitStatus: "",
    };
  },
  methods: {
    async sendMessage() {
      this.submitStatus = "";

      if (this.name && this.validateEmail() && this.message) {
        this.isSubmitting = true;

        try {
          await emailjs.send(
            process.env.VUE_APP_EMAILJS_SERVICE_ID,
            process.env.VUE_APP_EMAILJS_TEMPLATE_ID,
            {
              from_name: this.name,
              from_email: this.email,
              message: this.message,
              reply_to: this.email,
            },
            process.env.VUE_APP_EMAILJS_PUBLIC_KEY
          );

          this.name = "";
          this.email = "";
          this.message = "";
          this.nameStatus = "";
          this.emailStatus = "";
          this.messageStatus = "";
          this.submitStatus = "success";
        } catch (error) {
          console.error("EmailJS error:", error);
          this.submitStatus = "error";
        } finally {
          this.isSubmitting = false;
        }
      } else {
        this.validateName();
        this.validateMessage();
        this.emailStatus = this.validateEmail() ? "isValid" : "isFalse";
      }
    },
    validateName() {
      this.nameStatus = this.name ? "isValid" : "isFalse";
    },
    validateEmail() {
      /* eslint-disable */
      return /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(this.email);
    },
    validateMessage() {
      this.messageStatus = this.message ? "isValid" : "isFalse";
    },
  },
};
</script>

<style scoped>
input {
  color: rgba(255, 255, 255, 0.5);
  font-weight: 500;
  font-size: 16px;
  line-height: 26px;
  letter-spacing: -0.222222px;
  mix-blend-mode: normal;
  width: calc(100% - 32px);
  height: 43px;
  margin: 16px 0px;
  padding-left: 24px;
  background-color: transparent;
  border: none;
  border-bottom: 1px solid white;
  outline: none;
}
input:focus {
  color: white;
}

textarea {
  color: rgba(255, 255, 255, 0.5);
  font-weight: 500;
  font-size: 16px;
  line-height: 26px;
  letter-spacing: -0.222222px;
  mix-blend-mode: normal;
  width: calc(100% - 32px);
  height: 43px;
  margin: 16px 0px;
  padding-left: 24px;
  padding-bottom: 80px;
  background-color: transparent;
  border: none;
  border-bottom: 1px solid white;
  outline: none;
}

textarea:focus {
  color: white;
}

.isFalse {
  background: url("../assets/images/warning.png") no-repeat right;
  border-bottom: 1px solid #ff6f5b;
}
.isValid {
  color: white;
  border-bottom: 2px solid green;
}

.warning {
  color: #ff6f5b;
  margin-top: -8px;
  padding-right: 8px;
  text-align: right;
  font-weight: 500;
  font-size: 12px;
  line-height: 16px;
}

.feedback {
  margin-top: 16px;
  font-weight: 500;
  font-size: 14px;
  line-height: 20px;
}

.success {
  color: #4ee1a0;
}

.error {
  color: #ff6f5b;
}

button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>
