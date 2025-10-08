-- Insert demo users with hashed passwords (password123)
-- Passwords are hashed with bcrypt with 12 rounds

-- Demo homeowner
INSERT INTO users (id, email, password_hash, role) VALUES (
    'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
    'homeowner@demo.com',
    '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj/J9eHCOOLa',
    'homeowner'
);

-- Demo contractor
INSERT INTO users (id, email, password_hash, role) VALUES (
    'b2c3d4e5-f6a7-8901-bcde-f23456789012',
    'contractor@demo.com',
    '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj/J9eHCOOLa',
    'contractor'
);

-- Demo worker
INSERT INTO users (id, email, password_hash, role) VALUES (
    'c3d4e5f6-a7b8-9012-cdef-345678901234',
    'worker@demo.com',
    '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj/J9eHCOOLa',
    'worker'
);

-- Demo admin
INSERT INTO users (id, email, password_hash, role) VALUES (
    'd4e5f6a7-b8c9-0123-defa-456789012345',
    'admin@demo.com',
    '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj/J9eHCOOLa',
    'admin'
);

-- Insert contractor profiles
INSERT INTO contractor_profiles (
    id, user_id, company_name, address, phone, description, 
    services, price_range, rating, review_count, verified, 
    latitude, longitude, portfolio_images
) VALUES 
(
    'e5f6a7b8-c9d0-1234-efab-567890123456',
    'b2c3d4e5-f6a7-8901-bcde-f23456789012',
    'Elite Construction Co.',
    '123 Main St, Downtown District, NY 10001',
    '(555) 123-4567',
    'Premium construction company specializing in residential and commercial projects. Over 15 years of experience in the industry.',
    ARRAY['General Construction', 'Kitchen Remodel', 'Bathroom Remodel', 'Home Renovation'],
    '$50-100/hr',
    4.9,
    127,
    true,
    40.7589,
    -73.9851,
    ARRAY['/contractor-team.jpg', '/hero-construction.jpg']
),
(
    'f6a7b8c9-d0e1-2345-fabc-678901234567',
    'a1b2c3d4-e5f6-7890-abcd-ef1234567890', -- This will be updated to a different user
    'Pro Electric Solutions',
    '456 West Ave, Westside, NY 10002',
    '(555) 234-5678',
    'Licensed electrical contractors providing residential and commercial electrical services. 24/7 emergency service available.',
    ARRAY['Electrical', 'Smart Home', 'Generator Installation'],
    '$75-125/hr',
    4.8,
    89,
    true,
    40.7505,
    -73.9934,
    ARRAY['/skilled-worker.jpg']
),
(
    'a7b8c9d0-e1f2-3456-abcd-789012345678',
    'c3d4e5f6-a7b8-9012-cdef-345678901234', -- This will be updated to a different user
    'Master Plumbing Services',
    '789 East Blvd, Eastside, NY 10003',
    '(555) 345-6789',
    'Family-owned plumbing business serving the community for over 20 years. Expert in all plumbing repairs and installations.',
    ARRAY['Plumbing', 'Water Heater', 'Drain Cleaning'],
    '$60-95/hr',
    4.9,
    156,
    true,
    40.7282,
    -73.7949,
    ARRAY['/consultation.jpg']
);

-- Update the contractor profiles with correct user_ids
UPDATE contractor_profiles SET 
    user_id = 'd4e5f6a7-b8c9-0123-defa-456789012345' 
WHERE id = 'f6a7b8c9-d0e1-2345-fabc-678901234567';

UPDATE contractor_profiles SET 
    user_id = 'a1b2c3d4-e5f6-7890-abcd-ef1234567890' 
WHERE id = 'a7b8c9d0-e1f2-3456-abcd-789012345678';

-- Insert worker profiles
INSERT INTO worker_profiles (
    id, user_id, name, skill_type, daily_wage, location, 
    latitude, longitude, availability, experience, rating, review_count, profile_image
) VALUES 
(
    'b8c9d0e1-f2a3-4567-bcde-890123456789',
    'c3d4e5f6-a7b8-9012-cdef-345678901234',
    'John Smith',
    'Electrical',
    300.00,
    'Brooklyn, NY',
    40.6782,
    -73.9442,
    true,
    8,
    4.7,
    45,
    '/skilled-worker.jpg'
),
(
    'c9d0e1f2-a3b4-5678-cdef-901234567890',
    'a1b2c3d4-e5f6-7890-abcd-ef1234567890', -- This will be updated to a different user
    'Mike Johnson',
    'Plumbing',
    280.00,
    'Queens, NY',
    40.7282,
    -73.7949,
    true,
    12,
    4.8,
    67,
    '/tools-layout.jpg'
),
(
    'd0e1f2a3-b4c5-6789-defa-012345678901',
    'b2c3d4e5-f6a7-8901-bcde-f23456789012', -- This will be updated to a different user
    'Sarah Davis',
    'General Construction',
    350.00,
    'Manhattan, NY',
    40.7589,
    -73.9851,
    false,
    15,
    4.9,
    89,
    '/contractor-team.jpg'
);

-- Update the worker profiles with correct user_ids
UPDATE worker_profiles SET 
    user_id = 'b2c3d4e5-f6a7-8901-bcde-f23456789012' 
WHERE id = 'c9d0e1f2-a3b4-5678-cdef-901234567890';

UPDATE worker_profiles SET 
    user_id = 'd4e5f6a7-b8c9-0123-defa-456789012345' 
WHERE id = 'd0e1f2a3-b4c5-6789-defa-012345678901';

-- Insert sample jobs
INSERT INTO jobs (
    id, homeowner_id, title, description, location, service_type, 
    budget_min, budget_max, latitude, longitude
) VALUES 
(
    'e1f2a3b4-c5d6-7890-efab-123456789012',
    'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
    'Kitchen Renovation Project',
    'Looking to completely renovate our kitchen with new cabinets, countertops, and appliances. Approximately 200 sq ft space.',
    'Manhattan, NY 10001',
    'Kitchen Remodel',
    15000.00,
    25000.00,
    40.7589,
    -73.9851
),
(
    'f2a3b4c5-d6e7-8901-fabc-234567890123',
    'b2c3d4e5-f6a7-8901-bcde-f23456789012',
    'Bathroom Plumbing Repair',
    'Need to fix leaking pipes under bathroom sink and replace old faucet. Also interested in upgrading to water-efficient fixtures.',
    'Brooklyn, NY 11201',
    'Plumbing',
    800.00,
    2000.00,
    40.6782,
    -73.9442
);

-- Insert sample applications
INSERT INTO applications (
    id, job_id, applicant_id, applicant_type, message, proposed_price
) VALUES 
(
    'a3b4c5d6-e7f8-9012-abcd-345678901234',
    'e1f2a3b4-c5d6-7890-efab-123456789012',
    'b2c3d4e5-f6a7-8901-bcde-f23456789012',
    'contractor',
    'We have extensive experience in kitchen renovations and can complete this project within 3 weeks. Our team specializes in custom cabinetry and high-end finishes.',
    18500.00
),
(
    'b4c5d6e7-f8a9-0123-bcde-456789012345',
    'f2a3b4c5-d6e7-8901-fabc-234567890123',
    'c3d4e5f6-a7b8-9012-cdef-345678901234',
    'worker',
    'I can fix the leaking pipes and install new water-efficient fixtures. Licensed plumber with 8 years experience. Available to start immediately.',
    1200.00
);

-- Insert sample ratings
INSERT INTO ratings (id, rater_id, ratee_id, job_id, rating, review) VALUES 
(
    'c5d6e7f8-a9b0-1234-cdef-567890123456',
    'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
    'b2c3d4e5-f6a7-8901-bcde-f23456789012',
    'e1f2a3b4-c5d6-7890-efab-123456789012',
    5,
    'Excellent work on our kitchen renovation! Professional team, great communication, and beautiful results. Highly recommended!'
),
(
    'd6e7f8a9-b0c1-2345-defa-678901234567',
    'b2c3d4e5-f6a7-8901-bcde-f23456789012',
    'c3d4e5f6-a7b8-9012-cdef-345678901234',
    'f2a3b4c5-d6e7-8901-fabc-234567890123',
    4,
    'Good plumbing work. Fixed the leaks quickly and cleaned up afterward. Would hire again.'
);

-- Insert sample messages
INSERT INTO messages (id, sender_id, receiver_id, application_id, message) VALUES 
(
    'e7f8a9b0-c1d2-3456-efab-789012345678',
    'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
    'b2c3d4e5-f6a7-8901-bcde-f23456789012',
    'a3b4c5d6-e7f8-9012-abcd-345678901234',
    'Hi, I\'m interested in your proposal for the kitchen renovation. Can we schedule a time to discuss the details?'
),
(
    'f8a9b0c1-d2e3-4567-fabc-890123456789',
    'b2c3d4e5-f6a7-8901-bcde-f23456789012',
    'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
    'a3b4c5d6-e7f8-9012-abcd-345678901234',
    'Hello! Thank you for your interest. I\'d be happy to discuss the project details. When would be a good time for you?'
);