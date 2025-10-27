
import React from 'react';
import Button from "./Button";

// types/index.ts
export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  avatarUrl?: string;
}

export interface UserProfileCardProps {
  user: User;
  showEmail?: boolean;
  showRole?: boolean;
  onEdit?: (userId: string) => void;
  children?: React.ReactNode;
}

function UserProfileCard({
  user,
  showEmail = true,
  showRole = true,
  onEdit,
  children,
}: UserProfileCardProps) {
  return (
    <div>
      <div className="bg-white text-gray-800 rounded-lg shadow-lg p-5 w-80">
        <img src={user.avatarUrl} alt="user-avatar" width="100" className="w-24 h-24 rounded-full mb-3 object-cover"/>

        <div className="flex flex-col text-center">
          <h2 className='text-lg font-semibold'>{user.name}</h2>

          <div>
            {showEmail && <p className="text-sm text-gray-600">{user.email}</p>}</div>

          <div>
            {showRole && <p className="text-sm text-gray-500">{user.role}</p>}</div>
        </div>
          {children && <div className="mt-3 text-sm text-gray-700">{children}</div>}
      </div>

        {children && <div className="mt-3 text-sm text-gray-700">{children}</div>}

      {onEdit && (
        <div className="mt-4">
        <Button text="Edit Profile" onClick={() => onEdit(user.id)}></Button>
        </div>
      )}

      
      {/* <div>{children}</div> */}
    </div>
  );
}

export default UserProfileCard;