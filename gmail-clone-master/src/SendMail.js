import React from "react";
import "./SendMail.css";
import CloseIcon from "@mui/icons-material/Close";
import { Button } from "@mui/material";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { closeSendMessage } from "./features/mailSlice"; // Import the action to close the send message modal
function SendMail() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit=(formdata)=>{
    console.log(formdata);
    // Here you would typically dispatch an action to send the email
    // For example: dispatch(sendEmail(data));
    // After sending, you might want to close the send message modal
    // dispatch(closeSendMessage());
  }
  const dispatch = useDispatch();
  return (
    <div className="sendMail">
      <div className="sendMail__header">
        <h3>New Message</h3>
        <CloseIcon 
         onClick={() => dispatch(closeSendMessage())} // Dispatch the action to close the send message modal
         className="sendMail__close" />
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        <input
          {...register("to", { required: true })}
          placeholder="To"
          type="email"
        />
        {errors.to && <p className="sendMail__error">This field is required</p>}

        <input {...register("subject", { required: true })} placeholder="Subject" type="text" />

        {errors.subject && <p className="sendMail__error">Subject field is required</p>}
        <input
          {...register("message", { required: true })}
          placeholder="Message...."
          type="text"
          className="sendMail__message"
        />
        {errors.message && <p className="sendMail__error">This field is required</p>}

        <div className="sendMail__options">
          <Button
            className="sendMail__send"
            variant="contained"
            color="primary"
            type="submit"
          >
            Send
          </Button>
        </div>
      </form>
    </div>
  );
}

export default SendMail;
