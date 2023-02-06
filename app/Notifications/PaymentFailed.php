<?php

namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class PaymentFailed extends Notification
{
    use Queueable;
    private $data;

    /**
     * Create a new notification instance.
     *
     * @return void
     */
    public function __construct($data)
    {
        $this->$data = $data;
    }

    /**
     * Get the notification's delivery channels.
     *
     * @param  mixed  $notifiable
     * @return array
     */
    public function via($notifiable)
    {
        return ['mail'];
    }

    /**
     * Get the mail representation of the notification.
     *
     * @param  mixed  $notifiable
     * @return \Illuminate\Notifications\Messages\MailMessage
     */
    public function toMail($notifiable)
    {
        $last4 = $this->data['last4'];
        if ($this->data['type'] == 'invoice.payment_action_required') {
            return (new MailMessage)
                ->subject('Confirm your payment')
                ->greeting('Please confirm your payment.')
                ->line("Please confirm your payment to FollowOF using your card. Your bank requires this security measure for your card ending in {$last4}.")
                ->action('Complete Payment', url('dashboard'))
                ->line('Thank you for using our application!');
        }
        return (new MailMessage)
            ->subject('Complete your payment')
            ->greeting('Update your card information.')
            ->line("We were unable to charge your card ending in {$last4} for your FollowOF subscription. Please update your card information.")
            ->action('Complete Payment', url('dashboard'))
            ->line('Thank you for using our application!');
    }

    /**
     * Get the array representation of the notification.
     *
     * @param  mixed  $notifiable
     * @return array
     */
    public function toArray($notifiable)
    {
        return [
            //
        ];
    }
}
