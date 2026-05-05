"""
Impact Academy — Email Service
Handles all email communications for enrollment workflow.
"""

import aiosmtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from typing import Optional
import os
from datetime import datetime

from app.config import get_settings


class EmailService:
    """Service for sending emails via SMTP."""
    
    def __init__(self):
        settings = get_settings()
        self.smtp_host = settings.SMTP_HOST
        self.smtp_port = settings.SMTP_PORT
        self.smtp_username = settings.SMTP_USERNAME
        self.smtp_password = settings.SMTP_PASSWORD
        self.from_email = settings.FROM_EMAIL
        self.from_name = "Impact Academy"
    
    async def send_email(
        self,
        to_email: str,
        subject: str,
        html_content: str,
        text_content: Optional[str] = None
    ) -> bool:
        """Send an email using SMTP."""
        try:
            # Create message
            message = MIMEMultipart("alternative")
            message["Subject"] = subject
            message["From"] = f"{self.from_name} <{self.from_email}>"
            message["To"] = to_email
            
            # Add text and HTML parts
            if text_content:
                text_part = MIMEText(text_content, "plain")
                message.attach(text_part)
            
            html_part = MIMEText(html_content, "html")
            message.attach(html_part)
            
            # Send email
            await aiosmtplib.send(
                message,
                hostname=self.smtp_host,
                port=self.smtp_port,
                username=self.smtp_username,
                password=self.smtp_password,
                start_tls=True,
            )
            
            return True
            
        except Exception as e:
            print(f"Failed to send email: {e}")
            return False
    
    async def send_enrollment_confirmation(
        self,
        parent_name: str,
        student_name: str,
        to_email: str,
        enrollment_id: int
    ) -> bool:
        """Send enrollment confirmation email to parent."""
        subject = "Enrollment Application Received - Impact Academy"
        
        html_content = f"""
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Enrollment Confirmation</title>
            <style>
                body {{ font-family: Arial, sans-serif; line-height: 1.6; color: #333; }}
                .container {{ max-width: 600px; margin: 0 auto; padding: 20px; }}
                .header {{ background: #0071E3; color: white; padding: 20px; text-align: center; }}
                .content {{ padding: 20px; background: #f9f9f9; }}
                .footer {{ padding: 20px; text-align: center; color: #666; }}
                .btn {{ display: inline-block; padding: 12px 24px; background: #0071E3; color: white; text-decoration: none; border-radius: 5px; margin: 10px 0; }}
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h1>Impact Academy</h1>
                    <p>Enrollment Application Received</p>
                </div>
                <div class="content">
                    <h2>Dear {parent_name},</h2>
                    <p>Thank you for your interest in Impact Academy! We have successfully received the enrollment application for <strong>{student_name}</strong>.</p>
                    
                    <h3>Application Details:</h3>
                    <ul>
                        <li><strong>Application ID:</strong> #{enrollment_id}</li>
                        <li><strong>Student Name:</strong> {student_name}</li>
                        <li><strong>Submitted:</strong> {datetime.now().strftime('%B %d, %Y at %I:%M %p')}</li>
                    </ul>
                    
                    <p><strong>What happens next?</strong></p>
                    <ol>
                        <li>Our team will review your application within 24 hours</li>
                        <li>We'll contact you at this email address for any additional information</li>
                        <li>Once approved, you'll receive login credentials to access your dashboard</li>
                    </ol>
                    
                    <p>If you have any questions, please don't hesitate to contact us.</p>
                    
                    <div style="text-align: center; margin: 30px 0;">
                        <a href="https://impact-academy.com" class="btn">Visit Our Website</a>
                    </div>
                </div>
                <div class="footer">
                    <p>Impact Academy | Building Champions</p>
                    <p>This is an automated message. Please do not reply to this email.</p>
                </div>
            </div>
        </body>
        </html>
        """
        
        text_content = f"""
        Impact Academy - Enrollment Application Received
        
        Dear {parent_name},
        
        Thank you for your interest in Impact Academy! We have successfully received the enrollment application for {student_name}.
        
        Application Details:
        - Application ID: #{enrollment_id}
        - Student Name: {student_name}
        - Submitted: {datetime.now().strftime('%B %d, %Y at %I:%M %p')}
        
        What happens next?
        1. Our team will review your application within 24 hours
        2. We'll contact you at this email address for any additional information
        3. Once approved, you'll receive login credentials to access your dashboard
        
        If you have any questions, please don't hesitate to contact us.
        
        Visit our website: https://impact-academy.com
        
        This is an automated message. Please do not reply to this email.
        """
        
        return await self.send_email(to_email, subject, html_content, text_content)
    
    async def send_parent_credentials(
        self,
        parent_name: str,
        student_name: str,
        to_email: str,
        username: str,
        temporary_password: str
    ) -> bool:
        """Send login credentials to new parent."""
        subject = "Your Impact Academy Login Credentials"
        
        html_content = f"""
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Welcome to Impact Academy</title>
            <style>
                body {{ font-family: Arial, sans-serif; line-height: 1.6; color: #333; }}
                .container {{ max-width: 600px; margin: 0 auto; padding: 20px; }}
                .header {{ background: #0071E3; color: white; padding: 20px; text-align: center; }}
                .content {{ padding: 20px; background: #f9f9f9; }}
                .credentials {{ background: white; padding: 15px; border: 2px solid #0071E3; border-radius: 5px; margin: 20px 0; }}
                .footer {{ padding: 20px; text-align: center; color: #666; }}
                .btn {{ display: inline-block; padding: 12px 24px; background: #0071E3; color: white; text-decoration: none; border-radius: 5px; margin: 10px 0; }}
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h1>🎉 Welcome to Impact Academy!</h1>
                    <p>Your Enrollment Has Been Approved</p>
                </div>
                <div class="content">
                    <h2>Dear {parent_name},</h2>
                    <p>Great news! Your enrollment application for <strong>{student_name}</strong> has been approved. Welcome to the Impact Academy family!</p>
                    
                    <h3>Your Login Credentials:</h3>
                    <div class="credentials">
                        <p><strong>Username/Email:</strong> {to_email}</p>
                        <p><strong>Password:</strong> {temporary_password}</p>
                        <p><strong>Login URL:</strong> <a href="https://impact-academy.com/login">https://impact-academy.com/login</a></p>
                    </div>
                    
                    <p><strong>Important:</strong> Please log in and change your password immediately for security.</p>
                    
                    <h3>What you can do with your account:</h3>
                    <ul>
                        <li>View your child's progress and attendance</li>
                        <li>Access training schedules and programs</li>
                        <li>Make payments and manage subscriptions</li>
                        <li>Communicate with coaches</li>
                        <li>View achievements and performance reports</li>
                    </ul>
                    
                    <div style="text-align: center; margin: 30px 0;">
                        <a href="https://impact-academy.com/login" class="btn">Login Now</a>
                    </div>
                    
                    <p>If you have any trouble logging in, please contact our support team.</p>
                </div>
                <div class="footer">
                    <p>Impact Academy | Building Champions</p>
                    <p>This is an automated message. Please do not reply to this email.</p>
                </div>
            </div>
        </body>
        </html>
        """
        
        text_content = f"""
        Welcome to Impact Academy!
        
        Dear {parent_name},
        
        Great news! Your enrollment application for {student_name} has been approved. Welcome to the Impact Academy family!
        
        Your Login Credentials:
        - Username/Email: {to_email}
        - Password: {temporary_password}
        - Login URL: https://impact-academy.com/login
        
        Important: Please log in and change your password immediately for security.
        
        What you can do with your account:
        - View your child's progress and attendance
        - Access training schedules and programs
        - Make payments and manage subscriptions
        - Communicate with coaches
        - View achievements and performance reports
        
        Login here: https://impact-academy.com/login
        
        If you have any trouble logging in, please contact our support team.
        
        This is an automated message. Please do not reply to this email.
        """
        
        return await self.send_email(to_email, subject, html_content, text_content)


# Global email service instance
email_service = EmailService()
